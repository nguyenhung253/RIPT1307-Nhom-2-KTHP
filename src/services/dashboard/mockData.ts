import type { Post, Author } from './types';

export const mockPosts: Post[] = [
  {
    id: 1,
    author: 'QStack Announcer',
    avatar: 'S',
    time: 'Thứ Sáu, 3:00 CH',
    readTime: '2 phút đọc',
    title:
      '[HTTT] 🔥CHÍNH THỨC MỞ ĐƠN ĐĂNG KÝ CHUỖI WORKSHOP: TECH CAREER GROWTH CHO DÂN TECH',
    tags: ['Announcement'],
    pinned: true,
    stats: { views: 82, bookmarks: 4, comments: 1, upvotes: 8 },
  },
  {
    id: 2,
    author: 'QStack Announcer',
    avatar: 'S',
    time: 'Thứ Năm, 4:57 CH',
    readTime: '3 phút đọc',
    title:
      '[IMPORTANT UPDATE] QSTACK CV CẬP NHẬT CHÍNH SÁCH BẢO MẬT VÀ QUẢN LÝ DỮ LIỆU NGƯỜI DÙNG',
    tags: ['MAYFEST2026', 'Announcement'],
    pinned: true,
    stats: { views: 121, bookmarks: 12, comments: 3, upvotes: 14 },
  },
  {
    id: 3,
    author: 'QStack Announcer',
    avatar: 'S',
    time: 'Tháng 4 24, 4:00 CH',
    readTime: '5 phút đọc',
    title:
      '[CHÍNH THỨC] Công bố Thể lệ chi tiết sự kiện QStack Mayfest 2026 - Uncode the Mindset',
    tags: ['Announcement'],
    pinned: true,
    stats: { views: 94, bookmarks: 9, comments: 2, upvotes: 12 },
  },
  {
    id: 4,
    author: 'Saitaman Q',
    avatar: 'https://i.pravatar.cc/150?u=saitaman',
    time: 'khoảng 6 giờ trước',
    readTime: '7 phút đọc',
    title:
      'Android Đang Tiến Hóa Chóng Mặt Trong Năm 2026 — Đây Là Những Gì Bạn Thực Sự Cần Biết',
    tags: ['MAYFEST2026', 'Android', 'Kotlin', 'Jetpack Compose', 'Android app Development'],
    pinned: false,
    stats: { views: 31, bookmarks: 0, comments: 0, upvotes: 0 },
  },
  {
    id: 5,
    author: 'Nguyễn Huy Hoàng',
    avatar: 'https://www.o-study.net/wp-content/uploads/2026/04/hinh-avatar-meo-vo-tri.jpg',
    time: 'khoảng 6 giờ trước',
    readTime: '9 phút đọc',
    title:
      'Ám ảnh "502 Bad Gateway": Giải phẫu PHP-FPM và nghệ thuật tối ưu Server chịu tải cao',
    tags: ['Ad Server', 'cài đặt laravel', 'DevOps', 'đọc file trong php', 'nginx'],
    pinned: false,
    stats: { views: 23, bookmarks: 1, comments: 1, upvotes: 0 },
  },
  {
    id: 6,
    author: 'Jerry Tập Code',
    avatar: 'https://betapto.edu.vn/upload/2025/06/meme-jerry-033.webp',
    time: 'khoảng 7 giờ trước',
    readTime: '6 phút đọc',
    title:
      'Từ Java Backend Developer đến AI-Augmented Developer: Tôi dùng GPT/Codex để code nhanh hơn, đỡ "toang" hơn như thế nào?',
    tags: ['MAYFEST2026', 'Java', 'AI', 'Productivity', 'Career'],
    pinned: false,
    stats: { views: 45, bookmarks: 2, comments: 4, upvotes: 7 },
  },
  {
    id: 7,
    author: 'fatfish',
    avatar: 'https://mautranhve.vn/wp-content/uploads/2025/10/avatar-fb-vo-tri.jpg',
    time: 'khoảng 7 giờ trước',
    readTime: '7 phút đọc',
    title:
      'Red Team AI: Khi mỗi AI là một cánh cửa sập – Phần 2: Góc nhìn phân tích kỹ thuật',
    tags: ['MAYFEST2026', 'redteam AI', 'multi AI Agent'],
    pinned: false,
    stats: { views: 36, bookmarks: 3, comments: 1, upvotes: 3 },
  },
  {
    id: 8,
    author: 'Anh Tuan',
    avatar: 'https://cdn2.fptshop.com.vn/unsafe/Avatar_Facebook_dep_1_210f53f297.jpg',
    time: 'khoảng 7 giờ trước',
    readTime: '9 phút đọc',
    title:
      'Specification-Driven Development: Code Là Đầu Ra, Không Phải Điểm Khởi Đầu',
    tags: ['Development', 'Architecture'],
    pinned: false,
    stats: { views: 12, bookmarks: 0, comments: 0, upvotes: 2 },
  },
];

export const mockTopAuthors: Author[] = [
  {
    id: 1,
    name: 'Saitaman Q',
    avatar: 'https://i.pravatar.cc/150?u=saitaman',
    handle: '@khoaqh-2470',
    posts: 128,
  },
  {
    id: 2,
    name: 'Minh Trí',
    avatar: 'https://mautranhve.vn/wp-content/uploads/2025/10/avatar-fb-vo-tri-nam.jpg',
    handle: '@minhtri.dev',
    posts: 97,
  },
  {
    id: 3,
    name: 'Hồng Nhung',
    avatar: 'https://i.ytimg.com/vi/gieefCit9BU/mqdefault.jpg',
    handle: '@nhung.nt',
    posts: 85,
  },
  {
    id: 4,
    name: 'Thanh Long',
    avatar: 'https://i.pravatar.cc/150?u=thanhlong',
    handle: '@longdev99',
    posts: 74,
  },
  {
    id: 5,
    name: 'Thế Thì Chịu',
    avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGn0ETpflRtvMruxeTCFnT34lP191eTaPjgA&s',
    handle: '@hackker',
    posts: 61,
  },
];