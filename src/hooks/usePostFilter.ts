import { useMemo, useState } from 'react';
import type { Post, SortType } from '@/services/dashboard/types';
import { filterAndSortPosts } from '@/utils/filterUtils';

export const usePostFilter = (posts: Post[]) => {
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<SortType>('latest');

  const filteredPosts = useMemo(() => {
    return filterAndSortPosts(posts, searchKeyword, selectedTags, sortBy);
  }, [posts, searchKeyword, selectedTags, sortBy]);

  const handleTagChange = (tag: string, checked: boolean) => {
    setSelectedTags((prev) =>
      checked ? [...prev, tag] : prev.filter((item) => item !== tag)
    );
  };

  const resetFilters = () => {
    setSearchKeyword('');
    setSelectedTags([]);
    setSortBy('latest');
  };

  return {
    searchKeyword,
    setSearchKeyword,
    selectedTags,
    setSelectedTags,
    handleTagChange,
    sortBy,
    setSortBy,
    filteredPosts,
    resetFilters,
  };
};
