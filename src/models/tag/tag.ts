import { useState } from 'react';
import { getTagsApi, mapApiTagToTagItem } from '@/services/tag';

export default function useTagModel() {
  const [tags, setTags] = useState<Tag.TagItem[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const loadTags = async () => {
    setLoading(true);
    try {
      const apiTags = await getTagsApi();
      if (apiTags && apiTags.length > 0) {
        const mapped = apiTags.map(mapApiTagToTagItem);
        setTags(mapped);
        return mapped;
      }
      setTags([]);
      return [];
    } catch (err) {
      console.error('Failed to load real tags:', err);
      setTags([]);
      return [];
    } finally {
      setLoading(false);
    }
  };

  const handleFollowToggle = (id: string) => {
    setTags((prevTags) =>
      prevTags.map((tag) =>
        tag.id === id ? { ...tag, isFollowing: !tag.isFollowing } : tag
      )
    );
  };

  return {
    tags,
    loading,
    loadTags,
    handleFollowToggle,
  };
}
