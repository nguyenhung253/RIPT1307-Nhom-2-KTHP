import request from '../request';

export const dashboardService = {
  async listUsersApi(params?: { page?: number; limit?: number }): Promise<{ data: any[]; total: number }> {
    const res = await request.get('/admin/users', { params });
    if (res && Array.isArray(res)) {
      return { data: res, total: res.length };
    }
    return {
      data: res?.data || [],
      total: res?.total || 0,
    };
  },

  async lockUserApi(userId: string): Promise<any> {
    return request.patch(`/admin/users/${userId}/lock`);
  },

  async unlockUserApi(userId: string): Promise<any> {
    return request.patch(`/admin/users/${userId}/unlock`);
  },

  async resetPasswordApi(userId: string, newPassword: string): Promise<any> {
    return request.patch(`/admin/users/${userId}/reset-password`, { newPassword });
  },

  async deletePostApi(postId: string): Promise<any> {
    return request.delete(`/admin/posts/${postId}`);
  },

  async deleteCommentApi(commentId: string): Promise<any> {
    return request.delete(`/admin/comments/${commentId}`);
  },
};
