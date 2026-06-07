import request from '../request';

export const mapApiPostToPost = (post: any): Post.Post => ({
  id: post.id,
  title: post.title,
  content: post.content || '',
  tags: Array.isArray(post.tags)
    ? post.tags.map((t: any) => ({
        id: t.id || t.tag?.id || '',
        name: t.name || t.tag?.name || '',
        slug: t.slug || t.tag?.slug || '',
      }))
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

export const getPosts = async (params?: {
  search?: string;
  tag?: string;
  sort?: 'latest' | 'oldest' | 'top';
  page?: number;
  limit?: number;
}): Promise<Post.Post[]> => {
  const response = await request.get('/posts', {
    params: {
      page: 1,
      limit: 20,
      sort: 'latest',
      ...params,
    },
  });
  return (response as any).map(mapApiPostToPost);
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
  return request.post('/votes', {
    targetType: targetType.toUpperCase(),
    targetId,
    value,
  });
};

export const deleteVoteApi = async (
  targetType: 'post' | 'comment',
  targetId: string | number,
): Promise<any> => {
  return request.delete('/votes', {
    data: {
      targetType: targetType.toUpperCase(),
      targetId,
    },
  });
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

export const reportApi = async (
  targetType: 'post' | 'comment',
  targetId: string | number,
  reason: string,
  details?: string,
): Promise<any> => {
  return request.post('/reports', {
    targetType: targetType.toUpperCase(),
    targetId,
    reason,
    details,
  });
};

export const updatePostApi = async (
  id: string,
  title: string,
  content: string,
  tagIds: string[],
): Promise<Post.Post> => {
  const post = await request.patch(`/posts/${id}`, { title, content, tagIds });
  return mapApiPostToPost(post);
};

export const updateCommentApi = async (
  id: string,
  content: string,
): Promise<any> => {
  return request.patch(`/comments/${id}`, { content });
};

export type ReplyItem = Post.ReplyItem;
export type CommentItem = Post.CommentItem;
export type Post = Post.Post;
export type CreatePostForm = Post.CreatePostForm;

