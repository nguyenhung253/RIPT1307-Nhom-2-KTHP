import Footer from '@/components/Footer';
import {
  BookOutlined,
  EditFilled,
  EyeFilled,
  EyeOutlined,
  LinkOutlined,
  MessageOutlined,
  PlusOutlined,
  PushpinFilled,
  StarFilled,
  TeamOutlined,
  UpOutlined,
} from '@ant-design/icons';
import { history } from '@umijs/max';
import { useEffect, useState } from 'react';
import {
  Avatar,
  Button,
  Col,
  Divider,
  Pagination,
  Row,
  Space,
  Tag,
  Tooltip,
  Typography,
  message,
} from 'antd';
import styles from './index.less';

const { Title, Text, Paragraph } = Typography;

type CreatedPost = {
  id: number;
  title: string;
  content: string;
  tags: string[];
  voteCount: number;
  answerCount: number;
  commentCount: number;
  createdAt: string;
};

const mockPosts = [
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
  },
  {
    id: 4,
    author: 'Saitaman Q',
    avatar: 'https://i.pravatar.cc/150?u=saitaman',
    time: 'khoảng 6 giờ trước',
    readTime: '7 phút đọc',
    title:
      'Android Đang Tiến Hóa Chóng Mặt Trong Năm 2026 — Đây Là Những Gì Bạn Thực Sự Cần Biết',
    tags: [
      'MAYFEST2026',
      'Android',
      'Kotlin',
      'Jetpack Compose',
      'Android app Development',
    ],
    pinned: false,
    stats: { views: 31, bookmarks: 0, comments: 0, upvotes: 0 },
  },
  {
    id: 5,
    author: 'Nguyễn Huy Hoàng',
    avatar:
      'https://www.o-study.net/wp-content/uploads/2026/04/hinh-avatar-meo-vo-tri.jpg',
    time: 'khoảng 6 giờ trước',
    readTime: '9 phút đọc',
    title:
      'Ám ảnh "502 Bad Gateway": Giải phẫu PHP-FPM và nghệ thuật tối ưu Server chịu tải cao',
    tags: [
      'Ad Server',
      'cài đặt laravel',
      'DevOps',
      'đọc file trong php',
      'nginx',
    ],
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
      ' Từ Java Backend Developer đến AI-Augmented Developer: Tôi dùng GPT/Codex để code nhanh hơn, đỡ "toang" hơn như thế nào?',
    tags: [
      'MAYFEST2026',
      'Java',
      'AI',
      'PromptEngineering',
      'SoftwareEngineering',
    ],
    pinned: false,
    stats: { views: 41, bookmarks: 1, comments: 1, upvotes: 1 },
  },
  {
    id: 7,
    author: 'fatfish',
    avatar:
      'https://mautranhve.vn/wp-content/uploads/2025/10/avatar-fb-vo-tri.jpg',
    time: 'khoảng 7 giờ trước',
    readTime: '7 phút đọc',
    title:
      ' Red Team AI: Khi mỗi AI là một cánh cửa sập – Phần 2: Góc nhìn phân tích kỹ thuật',
    tags: ['MAYFEST2026', 'redteam AI', 'multi AI Agent'],
    pinned: false,
    stats: { views: 36, bookmarks: 3, comments: 1, upvotes: 3 },
  },
  {
    id: 8,
    author: 'Anh Tuan',
    avatar:
      'https://cdn2.fptshop.com.vn/unsafe/Avatar_Facebook_dep_1_210f53f297.jpg',
    time: 'khoảng 7 giờ trước',
    readTime: '9 phút đọc',
    title:
      'Specification-Driven Development: Code Là Đầu Ra, Không Phải Điểm Khởi Đầu',
    tags: ['Development', 'Architecture'],
    pinned: false,
    stats: { views: 12, bookmarks: 0, comments: 0, upvotes: 2 },
  },
];

const mockSidebarQuestions = [
  {
    id: 1,
    title:
      'Hành trình học AWS Certified AI Practitioner – Không đơn giản như mình nghĩ',
    votes: 1,
    answers: 0,
    views: 152,
    comments: 0,
    author: 'Russell Walker',
  },
  {
    id: 2,
    title:
      'How did I pass AI-900 Exam? What actually worked in the preparation journey?',
    votes: 0,
    answers: 1,
    views: 127,
    comments: 0,
    author: 'Russell Walker',
  },
  {
    id: 3,
    title: 'Cho mình hỏi về C# thread safe',
    votes: 0,
    answers: 1,
    views: 128,
    comments: 1,
    author: 'Lộc',
  },
];

const mockTopAuthors = [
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
    avatar:
      'https://mautranhve.vn/wp-content/uploads/2025/10/avatar-fb-vo-tri-nam.jpg',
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
    avatar:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGn0ETpflRtvMruxeTCFnT34lP191eTaPjgA&s',
    handle: '@hackker',
    posts: 61,
  },
];

const mockPopularTags = [
  { name: 'JavaScript', count: 1240 },
  { name: 'ReactJS', count: 980 },
  { name: 'Python', count: 876 },
  { name: 'Linux', count: 754 },
  { name: 'Docker', count: 632 },
  { name: 'Java', count: 590 },
  { name: 'MySQL', count: 481 },
  { name: 'TypeScript', count: 423 },
];

const HomePage = () => {
  const [createdPosts, setCreatedPosts] = useState<CreatedPost[]>([]);
  const handleCopyPostLink = (postId: number) => {
    const postLink = `${window.location.origin}/post/${postId}`;
    navigator.clipboard.writeText(postLink);
    message.success('Đã sao chép liên kết bài viết');
  };

  useEffect(() => {
    const postsText = localStorage.getItem('qstack_posts');

    if (postsText) {
      const posts: CreatedPost[] = JSON.parse(postsText);
      setCreatedPosts(posts);
    }
  }, []);

  const displayPosts = [
    ...createdPosts.map((post) => ({
      id: post.id,
      author: 'Bạn',
      avatar: 'M',
      time: 'vừa xong',
      readTime: '1 phút đọc',
      title: post.title,
      excerpt:
        post.content.length > 120
          ? `${post.content.slice(0, 120)}...`
          : post.content,
      tags: post.tags,
      pinned: false,
      stats: {
        views: 0,
        bookmarks: 0,
        comments: post.commentCount,
        upvotes: post.voteCount,
      },
    })),
    ...mockPosts.map((post) => ({
      ...post,
      excerpt: '',
    })),
  ];
  return (
    <>
      <div className={styles.container}>
        <Row gutter={48}>
          {/* Left Column - Main Feed */}
          <Col xs={24} md={17}>
            <div className={styles.feedContainer}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 24,
                }}
              >
                <Title level={3} style={{ margin: 0 }}>
                  Bài viết mới nhất
                </Title>

                <Button
                  type="primary"
                  icon={<PlusOutlined />}
                  onClick={() => history.push('/post/create')}
                >
                  Tạo bài viết
                </Button>
              </div>

              {displayPosts.map((post, index) => (


                <div key={post.id} className={styles.postItem}>
                  {index !== 0 && <Divider className={styles.divider} />}
                  <Row wrap={false}>
                    <Col flex="64px" style={{ textAlign: 'center' }}>
                      {post.avatar.length === 1 ? (
                        <Avatar
                          size={48}
                          style={{
                            backgroundColor: '#fff',
                            color: '#5488c7',
                            fontSize: 28,
                            border: '1px solid #e8e8e8',
                          }}
                        >
                          {post.avatar}
                        </Avatar>
                      ) : (
                        <Avatar size={48} src={post.avatar} />
                      )}
                    </Col>
                    <Col flex="auto">
                      <div className={styles.postMeta}>
                        <Space size="small">
                          <Text className={styles.author}>{post.author}</Text>
                          <Text type="secondary" className={styles.metaText}>
                            {post.time}
                          </Text>
                          <Text type="secondary" className={styles.metaText}>
                            -
                          </Text>
                          <Text type="secondary" className={styles.metaText}>
                            {post.readTime}
                          </Text>
                          <Tooltip title="Sao chép liên kết">
                            <Button
                              type="text"
                              size="small"
                              icon={<LinkOutlined />}
                              onClick={(event) => {
                                event.stopPropagation();
                                handleCopyPostLink(post.id);
                              }}
                              style={{
                                color: '#8c8c8c',
                                padding: 0,
                                height: 'auto',
                              }}
                            />
                          </Tooltip>
                        </Space>
                        {post.pinned && (
                          <PushpinFilled style={{ color: '#5488c7' }} />
                        )}
                      </div>
                      <Title
                        level={4}
                        className={styles.postTitle}
                        onClick={() => history.push(`/post/${post.id}`)}
                      >
                        {post.title}
                      </Title>
                      {post.excerpt && (
                        <Paragraph
                          type="secondary"
                          ellipsis={{ rows: 2 }}
                          style={{ marginBottom: 12 }}
                        >
                          {post.excerpt}
                        </Paragraph>
                      )}
                      <div
                        className={styles.tags}
                        style={{ marginBottom: post.stats ? 16 : 0 }}
                      >
                        {post.tags.map((tag) => (
                          <Tag
                            key={tag}
                            color={tag.includes('MAY') ? 'magenta' : 'default'}
                            className={styles.tag}
                          >
                            {tag}
                          </Tag>
                        ))}
                      </div>
                      {post.stats && (
                        <div
                          className={styles.postStats}
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            color: '#8c8c8c',
                            fontSize: 14,
                            marginTop: 8,
                          }}
                        >
                          <Space size="large">
                            <Tooltip title={`Lượt xem: ${post.stats.views}`}>
                              <span
                                style={{
                                  cursor: 'pointer',
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: 6,
                                }}
                              >
                                <EyeOutlined /> {post.stats.views}
                              </span>
                            </Tooltip>

                            <Tooltip title={`Bookmark: ${post.stats.bookmarks}`}>
                              <span
                                style={{
                                  cursor: 'pointer',
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: 6,
                                }}
                              >
                                <BookOutlined /> {post.stats.bookmarks}
                              </span>
                            </Tooltip>

                            <Tooltip title={`Bình luận: ${post.stats.comments}`}>
                              <span
                                style={{
                                  cursor: 'pointer',
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: 6,
                                }}
                              >
                                <MessageOutlined /> {post.stats.comments}
                              </span>
                            </Tooltip>
                          </Space>
                          <Space>
                            <span
                              style={{
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 6,
                              }}
                            >
                              <UpOutlined /> {post.stats.upvotes}
                            </span>
                          </Space>
                        </div>
                      )}
                    </Col>
                  </Row>
                </div>
              ))}
              <div className={styles.paginationWrapper}>
                <Pagination
                  defaultCurrent={1}
                  total={22110}
                  showSizeChanger={false}
                />
              </div>
            </div>
          </Col>

          {/* Right Column - Sidebar */}
          <Col xs={24} md={7}>
            <div className={styles.sidebar}>
              <div className={styles.widget}>
                <Title level={5} className={styles.widgetTitle}>
                  CÂU HỎI MỚI NHẤT
                </Title>
                <Divider className={styles.widgetDivider} />

                <div className={styles.widgetContent}>
                  {mockSidebarQuestions.map((q, i) => (
                    <div key={q.id} className={styles.questionItem}>
                      {i !== 0 && (
                        <Divider className={styles.questionDivider} />
                      )}
                      <Paragraph
                        className={styles.questionTitle}
                        ellipsis={{ rows: 2 }}
                      >
                        {q.title}
                      </Paragraph>
                      <Space size="middle" className={styles.questionStats}>
                        <span className={styles.stat}>
                          <UpOutlined /> {q.votes}
                        </span>
                        <span className={styles.stat}>
                          <MessageOutlined /> {q.answers}
                        </span>
                        <span className={styles.stat}>
                          <EyeOutlined /> {q.views}
                        </span>
                        <span className={styles.stat}>
                          <MessageOutlined /> {q.comments}
                        </span>
                      </Space>
                      <div style={{ marginTop: 4 }}>
                        <Text
                          type="secondary"
                          className={styles.questionAuthor}
                        >
                          {q.author}
                        </Text>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className={styles.widget} style={{ marginTop: 32 }}>
                <Title level={5} className={styles.widgetTitle}>
                  CÁC TÁC GIẢ HÀNG ĐẦU
                </Title>
                <Divider className={styles.widgetDivider} />
                {mockTopAuthors.map((author, i) => (
                  <div
                    key={author.id}
                    className={styles.authorItem}
                    style={{ padding: '16px 0' }}
                  >
                    {i !== 0 && <Divider style={{ margin: '0 0 16px 0' }} />}
                    <Row wrap={false} gutter={16}>
                      <Col>
                        <Avatar src={author.avatar} size={48} />
                      </Col>
                      <Col flex="auto">
                        <div style={{ marginBottom: 4 }}>
                          <Text
                            className={styles.author}
                            style={{ display: 'block', fontSize: 15 }}
                          >
                            {author.name}
                          </Text>
                          <Text type="secondary" style={{ fontSize: 13 }}>
                            {author.handle}
                          </Text>
                        </div>
                        <Button
                          size="small"
                          icon={<PlusOutlined />}
                          style={{
                            color: '#5488c7',
                            borderColor: '#5488c7',
                            marginBottom: 12,
                            borderRadius: 4,
                            fontWeight: 500,
                          }}
                        >
                          Theo dõi
                        </Button>
                        <div style={{ color: '#8c8c8c', fontSize: 13 }}>
                          <Space size="middle">
                            <span>
                              <StarFilled
                                style={{ color: '#bfbfbf', marginRight: 4 }}
                              />{' '}
                              1.4K
                            </span>
                            <span>
                              <EditFilled
                                style={{ color: '#bfbfbf', marginRight: 4 }}
                              />{' '}
                              30
                            </span>
                            <span>
                              <TeamOutlined
                                style={{ color: '#bfbfbf', marginRight: 4 }}
                              />{' '}
                              22
                            </span>
                            <span>
                              <EyeFilled
                                style={{ color: '#bfbfbf', marginRight: 4 }}
                              />{' '}
                              6.5K
                            </span>
                          </Space>
                        </div>
                      </Col>
                    </Row>
                  </div>
                ))}
              </div>

              <div className={styles.widget} style={{ marginTop: 32 }}>
                <Title level={5} className={styles.widgetTitle}>
                  TAGS PHỔ BIẾN
                </Title>
                <Divider className={styles.widgetDivider} />
                <div className={styles.tagsCloud}>
                  {mockPopularTags.map((tag) => (
                    <Tag
                      key={tag.name}
                      className={styles.cloudTag}
                      color="default"
                    >
                      {tag.name}{' '}
                      <span className={styles.tagCount}>{tag.count}</span>
                    </Tag>
                  ))}
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </div>
      <Footer />
    </>
  );
};

export default HomePage;
