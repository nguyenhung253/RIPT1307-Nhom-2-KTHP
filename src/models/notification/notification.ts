import { useState, useEffect } from 'react';
import {
  getNotificationsApi,
  getUnreadCountApi,
  markAllAsReadApi,
  markAsReadApi,
  NotificationItem,
} from '@/services/notificationService';
import { socket } from '@/services/socket';

export default function useNotificationModel() {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const isLoggedIn = () => Boolean(localStorage.getItem('token'));

  const loadNotifications = async () => {
    if (!isLoggedIn()) return;
    try {
      const res = await getNotificationsApi(1, 20);
      setNotifications(res.list || []);
    } catch (error) {
      console.error('Load notifications failed:', error);
    }
  };

  const loadUnreadCount = async () => {
    if (!isLoggedIn()) return;
    try {
      const res = await getUnreadCountApi();
      setUnreadCount(res.count || 0);
    } catch (error) {
      console.error('Load unread count failed:', error);
    }
  };

  const markAllAsRead = async () => {
    if (!isLoggedIn()) return;
    try {
      await markAllAsReadApi();
      setUnreadCount(0);
      setNotifications((prev) =>
        prev.map((n) => ({ ...n, isRead: true }))
      );
    } catch (error) {
      console.error('Mark all as read failed:', error);
    }
  };

  const markAsRead = async (id: string) => {
    if (!isLoggedIn()) return;
    try {
      await markAsReadApi(id);
      setUnreadCount((prev) => Math.max(0, prev - 1));
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
      );
    } catch (error) {
      console.error('Mark notification as read failed:', error);
    }
  };

  // Real-time updates
  useEffect(() => {
    if (!isLoggedIn()) return;

    // Load initial values
    loadNotifications();
    loadUnreadCount();

    const handleNewNotification = (notification: any) => {
      setNotifications((prev) => [notification, ...prev]);
      setUnreadCount((prev) => prev + 1);
    };

    const handleUnreadCount = ({ count }: { count: number }) => {
      setUnreadCount(count);
    };

    socket.on('notification:new', handleNewNotification);
    socket.on('notification:unread-count', handleUnreadCount);

    return () => {
      socket.off('notification:new', handleNewNotification);
      socket.off('notification:unread-count', handleUnreadCount);
    };
  }, []);

  return {
    notifications,
    unreadCount,
    loadNotifications,
    loadUnreadCount,
    markAllAsRead,
    markAsRead,
  };
}
