import { useMemo } from 'react';
import type { Notification } from '@/services/dashboard/types';

export const useNotifications = (notifications: Notification[]) => {
  const unreadCount = useMemo(() => {
    return notifications.filter((item) => item.unread).length;
  }, [notifications]);

  const markAsRead = (notificationId: number) => {
  
    return notifications.map((item) =>
      item.id === notificationId ? { ...item, unread: false } : item
    );
  };

  const markAllAsRead = () => {
    return notifications.map((item) => ({ ...item, unread: false }));
  };

  return {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
  };
};
