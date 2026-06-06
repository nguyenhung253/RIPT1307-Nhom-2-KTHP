import request from '../request';

export const mapApiPostToPost = (post: any): Post.Post => ({
  id: post.id,
  title: post.title,
  content: post.content || '',
  tags: Array.isArray(post.tags)
    ? post.tags.map((t: any) => t.name || (t.tag && t.tag.name) || t.slug || t)
    : [],
  voteCount: post.voteCount || 0,
  answerCount: post.answerCount || 0,
  commentCount: post.commentCount || 0,
  comments: [],
  createdAt: post.createdAt || new Date().toISOString(),
  authorId: post.author?.id || post.authorId,
  author: post.author,
});

export const mapApiCommentToComment = (c: any): Post.CommentItem => ({
  id: c.id,
  content: c.content,
  author: c.author
    ? {
        id: c.author.id,
        fullName: c.author.fullName,
        avatarUrl: c.author.avatarUrl,
      }
    : 'Người dùng ẩn danh',
  createdAt: c.createdAt,
  voteCount: c.voteCount || 0,
  replies: Array.isArray(c.replies)
    ? c.replies.map((r: any) => ({
        id: r.id,
        content: r.content,
        author: r.author
          ? {
              id: r.author.id,
              fullName: r.author.fullName,
              avatarUrl: r.author.avatarUrl,
            }
          : 'Người dùng ẩn danh',
        createdAt: r.createdAt,
        voteCount: r.voteCount || 0,
      }))
    : [],
});

export const getPosts = async (): Promise<Post.Post[]> => {
  const posts = await request.get('/posts?page=1&limit=20&sort=latest');
  return (posts as any).map(mapApiPostToPost);
};

export const getPostById = async (
  id: string | undefined,
): Promise<Post.Post | null> => {
  if (!id) {
    return null;
  }
  const post = await request.get(`/posts/${id}`);
  return mapApiPostToPost(post);
};

export const createPostApi = async (
  title: string,
  content: string,
  tagIds: string[],
): Promise<Post.Post> => {
  const post = await request.post('/posts', { title, content, tagIds });
  return mapApiPostToPost(post);
};

export const voteApi = async (
  targetType: 'post' | 'comment',
  targetId: string | number,
  value: number,
): Promise<any> => {
  return request.post('/votes', { targetType, targetId, value });
};

export const deleteVoteApi = async (
  targetType: 'post' | 'comment',
  targetId: string | number,
): Promise<any> => {
  return request.delete('/votes', { data: { targetType, targetId } });
};

export const addCommentApi = async (
  postId: string | number,
  content: string,
  parentId?: string | number,
): Promise<Post.CommentItem> => {
  const comment = await request.post(`/posts/${postId}/comments`, { content, parentId });
  return mapApiCommentToComment(comment);
};

export const getCommentsApi = async (
  postId: string | number,
): Promise<Post.CommentItem[]> => {
  const comments = await request.get(`/posts/${postId}/comments`);
  return (comments as any).map(mapApiCommentToComment);
};
