import request from '../request';

export interface Tag {
  id: string;
  name: string;
  slug: string;
  postCount?: number;
}

export const getTagsApi = async (): Promise<Tag[]> => {
  return request.get('/tags');
};
