import request from '../request';

const getTagLogoUrl = (name: string): string => {
  const cleanName = name.toLowerCase().replace(/[^a-z0-9]/g, '');
  return `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${cleanName}/${cleanName}-original.svg`;
};

export const mapApiTagToTagItem = (t: Tag.Tag): Tag.TagItem => ({
  id: t.id,
  name: t.name,
  slug: t.slug,
  logo: t.logoUrl || getTagLogoUrl(t.name),
  postsCount: t.postCount || 0,
  questionsCount: 0,
  followersCount: 0,
  isFollowing: false,
});

export const getTagsApi = async (): Promise<Tag.Tag[]> => {
  return request.get('/tags');
};
