declare namespace Post {
  export type ReplyItem = {
    id: string | number;
    content: string;
    author:
      | string
      | {
          id: string;
          fullName: string;
          avatarUrl?: string;
        };
    createdAt: string;
    voteCount?: number;
  };

  export type CommentItem = {
    id: string | number;
    content: string;
    author:
      | string
      | {
          id: string;
          fullName: string;
          avatarUrl?: string;
        };
    createdAt: string;
    voteCount?: number;
    replies?: ReplyItem[];
  };

  export type TagItem = {
    id: string;
    name: string;
    slug: string;
  };

  export type Post = {
    id: string | number;
    title: string;
    content: string;
    tags: TagItem[];
    voteCount: number;
    answerCount: number;
    commentCount: number;
    comments: CommentItem[];
    createdAt: string;
    authorId?: string;
    author?: {
      id: string;
      fullName: string;
      avatarUrl?: string;
    };
  };

  export type CreatePostForm = {
    title: string;
    content: string;
    tags: string[];
  };
}
