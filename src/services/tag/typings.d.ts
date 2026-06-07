declare namespace Tag {
  export interface Tag {
    id: string;
    name: string;
    slug: string;
    postCount?: number;
    logoUrl?: string | null;
  }

  export interface TagItem {
    id: string;
    name: string;
    slug: string;
    logo: string;
    postsCount: number;
    questionsCount: number;
    followersCount: number;
    isFollowing: boolean;
  }
}
