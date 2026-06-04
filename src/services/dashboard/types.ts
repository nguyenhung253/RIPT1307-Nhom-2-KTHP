export interface Post {
  id: number;
  author: string;
  avatar: string;
  time: string;
  readTime: string;
  title: string;
  tags: string[];
  pinned: boolean;
  stats: {
    views: number;
    bookmarks: number;
    comments: number;
    upvotes: number;
  };
}

export interface Notification {
  id: number;
  title: string;
  description: string;
  time: string;
  unread: boolean;
}

export interface Author {
  id: number;
  name: string;
  avatar: string;
  handle: string;
  posts: number;
}

export interface Tag {
  name: string;
  count: number;
}

export type SortType = 'latest' | 'popular' | 'comments';
