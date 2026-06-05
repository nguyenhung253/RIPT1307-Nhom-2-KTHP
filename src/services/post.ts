import type { Post } from '@/types/post';

const POST_STORAGE_KEY = 'qstack_posts';

export const getPosts = (): Post[] => {
  const postsText = localStorage.getItem(POST_STORAGE_KEY);

  if (!postsText) {
    return [];
  }

  return JSON.parse(postsText);
};

export const savePosts = (posts: Post[]) => {
  localStorage.setItem(POST_STORAGE_KEY, JSON.stringify(posts));
};

export const createPost = (post: Post) => {
  const posts = getPosts();
  savePosts([post, ...posts]);
};

export const getPostById = (id: string | undefined) => {
  const posts = getPosts();

  return posts.find((post) => String(post.id) === id) || null;
};

export const updatePost = (updatedPost: Post) => {
  const posts = getPosts();

  const updatedPosts = posts.map((post) => {
    if (post.id === updatedPost.id) {
      return updatedPost;
    }

    return post;
  });

  savePosts(updatedPosts);
};