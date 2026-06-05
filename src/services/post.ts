import type { Post } from '@/types/post';

const API_URL = process.env.UMI_APP_API_URL;
const API_KEY = process.env.UMI_APP_API_KEY;

type ApiResponse<T> = {
  success: boolean;
  data: T;
  message?: string;
};

const request = async <T>(
  path: string,
  options: RequestInit = {},
): Promise<T> => {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': API_KEY || '',
      ...(options.headers || {}),
    },
  });

  const result: ApiResponse<T> = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || 'API request failed');
  }

  return result.data;
};

const mapApiPostToPost = (post: any): Post => ({
  id: post.id,
  title: post.title,
  content: post.content || '',
  tags: Array.isArray(post.tags)
    ? post.tags.map((tag: any) => tag.name || tag.slug || tag)
    : [],
  voteCount: post.voteCount || 0,
  answerCount: post.answerCount || 0,
  commentCount: post.commentCount || 0,
  comments: [],
  createdAt: post.createdAt || new Date().toISOString(),
});

export const getPosts = async (): Promise<Post[]> => {
  const posts = await request<any[]>('/posts?page=1&limit=20&sort=latest');

  return posts.map(mapApiPostToPost);
};

export const getPostById = async (
  id: string | undefined,
): Promise<Post | null> => {
  if (!id) {
    return null;
  }

  const post = await request<any>(`/posts/${id}`);

  return mapApiPostToPost(post);
};

export const createPost = async (post: Post): Promise<Post> => {
  return post;
};

export const updatePost = async (updatedPost: Post): Promise<Post> => {
  return updatedPost;
};