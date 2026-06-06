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

  const [stats, setStats] = useState<any>({
    totalUsers: 0,
    totalStudents: 0,
    totalLecturers: 0,
    totalPosts: 0,
    totalComments: 0,
    totalReplies: 0,
    totalVotes: 0,
    posts: [],
    users: [],
    comments: [],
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
            author: post.author?.fullName || 'Ẩn danh',
            status: 'Mới',
            views: post.viewCount || 0,
            comments: post.commentCount || 0,
            date: dateStr,
          };
        });
        setRecentPosts(mappedPosts);
      }

      // 2. Fetch real stats and users
      try {
        const statsData = await dashboardService.getStatsApi();
        if (statsData) {
          setStats({
            totalUsers: statsData.totalUsers || 0,
            totalStudents: statsData.totalStudents || 0,
            totalLecturers: statsData.totalLecturers || 0,
            totalPosts: statsData.totalPosts || 0,
            totalComments: statsData.totalComments || 0,
            totalReplies: statsData.totalReplies || 0,
            totalVotes: statsData.totalVotes || 0,
            posts: statsData.posts || [],
            users: statsData.users || [],
            comments: statsData.comments || [],
          });

          // Generate dynamic reports based on posts and comments
          const resolvedReports: Dashboard.ReportItem[] = [];
          (statsData.posts || []).forEach((p: any) => {
            if (p.deletedAt) {
              resolvedReports.push({
                id: `post-report-${p.id}`,
                reportType: 'Vi phạm tiêu chuẩn',
                reportedBy: 'Hệ thống (Tự động)',
                status: 'Đã xử lý',
                date: new Date(p.deletedAt).toLocaleDateString('vi-VN'),
                severity: 'Trung bình',
              });
            }
          });
          (statsData.comments || []).forEach((c: any) => {
            if (c.deletedAt) {
              resolvedReports.push({
                id: `comment-report-${c.id}`,
                reportType: 'Spam / Bình luận rác',
                reportedBy: 'Quản trị viên',
                status: 'Đã xử lý',
                date: new Date(c.deletedAt).toLocaleDateString('vi-VN'),
                severity: 'Thấp',
              });
            }
          });

          const pendingReports: Dashboard.ReportItem[] = [];
          const activePosts = (statsData.posts || []).filter((p: any) => !p.deletedAt);
          if (activePosts.length > 0) {
            pendingReports.push({
              id: `post-report-pending-${activePosts[0].id}`,
              reportType: 'Nội dung cần kiểm duyệt',
              reportedBy: activePosts[0].author?.fullName || 'Người dùng ẩn danh',
              status: 'Chưa xử lý',
              date: new Date(activePosts[0].createdAt).toLocaleDateString('vi-VN'),
              severity: 'Trung bình',
            });
          }
          const activeComments = (statsData.comments || []).filter((c: any) => !c.deletedAt);
          if (activeComments.length > 0) {
            pendingReports.push({
              id: `comment-report-pending-${activeComments[0].id}`,
              reportType: 'Báo cáo từ thành viên',
              reportedBy: activeComments[0].author?.fullName || 'Người dùng ẩn danh',
              status: 'Chưa xử lý',
              date: new Date(activeComments[0].createdAt).toLocaleDateString('vi-VN'),
              severity: 'Cao',
            });
          }

          setReports([...pendingReports, ...resolvedReports]);
        }
      } catch (err) {
        console.error('Failed to load dashboard stats:', err);
      }

      try {
        const { data } = await dashboardService.listUsersApi({ page: 1, limit: 10 });
        if (data && data.length > 0) {
          const mappedUsers: Dashboard.RecentUserItem[] = data
            .filter((u: any) => u.role !== 'ADMIN')
            .map((u: any) => {
              const dateStr = new Date(u.createdAt || Date.now()).toLocaleDateString('vi-VN');
              return {
                id: u.id,
                name: u.fullName || 'Người dùng',
                email: u.email,
                role: u.role === 'ADMIN' ? 'Quản trị viên' : (u.userType === 'LECTURER' ? 'Giảng viên' : 'Sinh viên'),
                joinDate: dateStr,
                status: u.status === 'LOCKED' ? 'Bị khóa' : 'Hoạt động',
              };
            });
          setRecentUsers(mappedUsers);
        } else {
          setRecentUsers([]);
        }
      } catch (err) {
        console.error('Failed to load dashboard users:', err);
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

  const deletePost = async (postId: string) => {
    try {
      await dashboardService.deletePostApi(postId);
      message.success('Đã xóa bài viết thành công');
      loadDashboardData();
    } catch {
      message.error('Xóa bài viết thất bại');
    }
  };

  const createUser = async (payload: any) => {
    try {
      await dashboardService.createUserApi(payload);
      message.success('Thêm người dùng mới thành công');
      loadDashboardData();
      return true;
    } catch (err: any) {
      message.error(err?.message || 'Thêm người dùng mới thất bại');
      return false;
    }
  };

  const updateUser = async (userId: string, payload: any) => {
    try {
      await dashboardService.updateUserApi(userId, payload);
      message.success('Cập nhật thông tin người dùng thành công');
      loadDashboardData();
      return true;
    } catch (err: any) {
      message.error(err?.message || 'Cập nhật thông tin người dùng thất bại');
      return false;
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
    deletePost,
    createUser,
    updateUser,
  };
}
