import request from '../request';

export interface NotificationItem {
  id: string;
  type: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export const getNotificationsApi = async (page = 1, limit = 20): Promise<{ list: NotificationItem[]; total: number }> => {
  return request.get('/notifications', { params: { page, limit } });
};

export const getUnreadCountApi = async (): Promise<{ count: number }> => {
  return request.get('/notifications/unread-count');
};

export const markAllAsReadApi = async (): Promise<any> => {
  return request.patch('/notifications/read-all');
};

export const markAsReadApi = async (id: string): Promise<any> => {
  return request.patch(`/notifications/${id}/read`);
};
