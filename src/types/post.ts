export type ReplyItem = {
  id: number;
  content: string;
  author: string;
  createdAt: string;
  voteCount?: number;
};

export type CommentItem = {
  id: number;
  content: string;
  author: string;
  createdAt: string;
  voteCount?: number;
  replies?: ReplyItem[];
};

export type Post = {
  id: number;
  title: string;
  content: string;
  tags: string[];
  voteCount: number;
  answerCount: number;
  commentCount: number;
  comments: CommentItem[];
  createdAt: string;
};

export type CreatePostForm = {
  title: string;
  content: string;
  tags: string[];
};