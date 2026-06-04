import type { Post, SortType } from '@/services/dashboard/types';


export const filterPostsBySearch = (posts: Post[], keyword: string): Post[] => {
  const query = keyword.trim().toLowerCase();
  if (!query) return posts;

  return posts.filter((post) =>
    post.title.toLowerCase().includes(query) ||
    post.author.toLowerCase().includes(query) ||
    post.tags.some((tag) => tag.toLowerCase().includes(query))
  );
};


export const filterPostsByTags = (posts: Post[], selectedTags: string[]): Post[] => {
  if (!selectedTags.length) return posts;
  
  return posts.filter((post) =>
    selectedTags.every((tag) => post.tags.includes(tag))
  );
};


export const sortPosts = (posts: Post[], sortBy: SortType): Post[] => {
  const sorted = [...posts];

  if (sortBy === 'popular') {
    return sorted.sort((a, b) => (b.stats?.views || 0) - (a.stats?.views || 0));
  }

  if (sortBy === 'comments') {
    return sorted.sort((a, b) => (b.stats?.comments || 0) - (a.stats?.comments || 0));
  }

  // 'latest' - return as is (default order)
  return sorted;
};

export const filterAndSortPosts = (
  posts: Post[],
  searchKeyword: string,
  selectedTags: string[],
  sortBy: SortType
): Post[] => {
  let filtered = filterPostsBySearch(posts, searchKeyword);
  filtered = filterPostsByTags(filtered, selectedTags);
  return sortPosts(filtered, sortBy);
};
