import { useState } from 'react';
import { message } from 'antd';
import { getPosts } from '@/services/post';
import { dashboardService } from '@/services/dashboard';

const mockRecentUsers: Dashboard.RecentUserItem[] = [
  {
    id: 'user-1',
    name: 'Nguyễn Văn A',
    email: 'nguyena@example.com',
    role: 'Sinh viên',
    joinDate: '2026-06-01',
    status: 'Hoạt động',
  },
  {
    id: 'user-2',
    name: 'Trần Thị B',
    email: 'tranb@example.com',
    role: 'Giảng viên',
    joinDate: '2026-05-28',
    status: 'Hoạt động',
  },
];

const mockReports: Dashboard.ReportItem[] = [
  {
    id: 1,
    reportType: 'Nội dung không phù hợp',
    reportedBy: 'Nguyễn Văn A',
    status: 'Chưa xử lý',
    date: '2026-06-03',
    severity: 'Cao',
  },
  {
    id: 2,
    reportType: 'Spam',
    reportedBy: 'Trần Thị B',
    status: 'Đã xử lý',
    date: '2026-06-02',
    severity: 'Trung bình',
  },
];

export default function useDashboardModel() {
  const [loading, setLoading] = useState(false);
  const [recentPosts, setRecentPosts] = useState<Dashboard.RecentPostItem[]>([]);
  const [recentUsers, setRecentUsers] = useState<Dashboard.RecentUserItem[]>(mockRecentUsers);
  const [reports, setReports] = useState<Dashboard.ReportItem[]>(mockReports);

  const [stats, setStats] = useState({
    totalUsers: 24512,
    totalStudents: 18204,
    totalLecturers: 6308,
    totalPosts: 112430,
    totalComments: 892100,
    totalReplies: 45219,
  });

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      // 1. Fetch real posts
      const posts = await getPosts();
      if (posts && Array.isArray(posts)) {
        const mappedPosts: Dashboard.RecentPostItem[] = posts.slice(0, 10).map((post: any) => {
          const dateStr = new Date(post.createdAt || Date.now()).toLocaleDateString('vi-VN');
          return {
            id: post.id,
            title: post.title,
            author: post.authorName || 'Ẩn danh',
            status: 'Mới',
            views: post.viewCount || 0,
            comments: post.commentCount || 0,
            date: dateStr,
          };
        });
        setRecentPosts(mappedPosts);
        
        // Dynamically adjust stats totalPosts based on real posts count if we want
        setStats((prev) => ({
          ...prev,
          totalPosts: prev.totalPosts + posts.length,
        }));
      }

      // 2. Fetch real users (only works if logged in user has ADMIN role)
      const userStr = localStorage.getItem('user');
      if (userStr) {
        const currentUser = JSON.parse(userStr);
        if (currentUser.role === 'ADMIN') {
          const { data } = await dashboardService.listUsersApi({ page: 1, limit: 10 });
          if (data && data.length > 0) {
            const mappedUsers: Dashboard.RecentUserItem[] = data.map((u: any) => {
              const dateStr = new Date(u.createdAt || Date.now()).toLocaleDateString('vi-VN');
              return {
                id: u.id,
                name: u.fullName || 'Người dùng',
                email: u.email,
                role: u.role === 'ADMIN' ? 'Quản trị viên' : (u.userType === 'LECTURER' ? 'Giảng viên' : 'Sinh viên'),
                joinDate: dateStr,
                status: u.isLocked ? 'Bị khóa' : 'Hoạt động',
              };
            });
            setRecentUsers(mappedUsers);
            setStats((prev) => ({
              ...prev,
              totalUsers: prev.totalUsers + data.length,
            }));
          }
        }
      }
    } catch (err) {
      console.error('Failed to load dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  const lockUser = async (userId: string) => {
    try {
      await dashboardService.lockUserApi(userId);
      message.success('Đã khóa tài khoản thành công');
      // reload
      loadDashboardData();
    } catch {
      message.error('Khóa tài khoản thất bại');
    }
  };

  const unlockUser = async (userId: string) => {
    try {
      await dashboardService.unlockUserApi(userId);
      message.success('Đã mở khóa tài khoản thành công');
      // reload
      loadDashboardData();
    } catch {
      message.error('Mở khóa tài khoản thất bại');
    }
  };

  return {
    loading,
    stats,
    recentPosts,
    recentUsers,
    reports,
    loadDashboardData,
    lockUser,
    unlockUser,
  };
}
