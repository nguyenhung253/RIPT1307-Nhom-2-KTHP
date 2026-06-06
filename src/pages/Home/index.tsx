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
  CaretUpFilled,
  CaretDownFilled,
} from '@ant-design/icons';
import { voteApi } from '@/services/post';
import { getTagsApi } from '@/services/tag';
import { history, useModel, useLocation } from '@umijs/max';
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
  Spin,
} from 'antd';
import { useEffect, useMemo, useState } from 'react';
import styles from './index.less';

const { Title, Text, Paragraph } = Typography;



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
  const { posts, loadPosts, searchQuery, selectedTag, loading } = useModel('post.post');
  const [popularTags, setPopularTags] = useState<any[]>([]);
  const location = useLocation();

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    if (searchParams.has('reset')) {
      loadPosts({ search: '', tag: '' });
      history.replace('/home');
    }
  }, [location.search]);

  useEffect(() => {
    getTagsApi().then(setPopularTags).catch(console.error);
  }, []);

  const selectedTagName = useMemo(() => {
    if (!selectedTag) return '';
    const found = popularTags.find((t) => t.slug === selectedTag);
    return found ? found.name : selectedTag;
  }, [selectedTag, popularTags]);

  const sidebarQuestions = useMemo(() => {
    if (!posts || posts.length === 0) {
      return mockSidebarQuestions;
    }
    return posts.slice(0, 3).map((p: any) => ({
      id: p.id,
      title: p.title,
      votes: p.voteCount || 0,
      answers: 0,
      views: p.viewCount || 0,
      comments: p.commentCount || 0,
      author: p.author?.fullName || 'Ẩn danh',
    }));
  }, [posts]);

  const topAuthors = useMemo(() => {
    if (!posts || posts.length === 0) {
      return mockTopAuthors;
    }

    const authorMap: Record<string, {
      id: string;
      name: string;
      avatar: string;
      handle: string;
      postsCount: number;
    }> = {};

    posts.forEach((p: any) => {
      if (!p.author) return;
      const authorId = p.author.id;
      if (!authorMap[authorId]) {
        authorMap[authorId] = {
          id: authorId,
          name: p.author.fullName || 'Người dùng',
          avatar: p.author.avatarUrl || p.author.fullName?.charAt(0).toUpperCase() || 'U',
          handle: `@${p.author.email?.split('@')[0] || 'user'}`,
          postsCount: 0,
        };
      }
      authorMap[authorId].postsCount++;
    });

    const sorted = Object.values(authorMap).sort((a, b) => b.postsCount - a.postsCount);
    
    return sorted.slice(0, 5).map((author) => ({
      id: author.id,
      name: author.name,
      avatar: author.avatar.length === 1
        ? `https://api.dicebear.com/7.x/initials/svg?seed=${author.name}`
        : author.avatar,
      handle: author.handle,
      posts: author.postsCount,
    }));
  }, [posts]);

  useEffect(() => {
    loadPosts();
  }, []);

  const handleCopyPostLink = (postId: number | string) => {
    const postLink = `${window.location.origin}/post/${postId}`;
    navigator.clipboard.writeText(postLink);
    message.success('Đã sao chép liên kết bài viết');
  };

  const handleVote = async (postId: string | number, value: 1 | -1) => {
    const token = localStorage.getItem('token');
    if (!token) {
      message.warning('Vui lòng đăng nhập để bình chọn');
      return;
    }
    try {
      await voteApi('post', postId, value);
      loadPosts();
      message.success('Đã bình chọn bài viết');
    } catch (error) {
      console.error('Vote failed:', error);
      message.error('Bình chọn thất bại');
    }
  };

  const displayPosts = posts.map((post) => ({
    id: post.id,
    author: post.author?.fullName || 'Người dùng ẩn danh',
    avatar: post.author?.avatarUrl || post.author?.fullName?.charAt(0).toUpperCase() || 'M',
    time: post.createdAt ? new Date(post.createdAt).toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }) : 'vừa xong',
    readTime: '2 phút đọc',
    title: post.title,
    excerpt: '',
    tags: post.tags || [],
    pinned: false,
    stats: {
      views: 0,
      bookmarks: 0,
      comments: post.commentCount || 0,
      upvotes: post.voteCount || 0,
    },
  }));
  return (
    <>
      <div className={styles.container}>
        <Row gutter={48}>
          {/* Left Column - Main Feed */}
          <Col xs={24} md={17}>
            <Spin spinning={loading} size="large">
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
                  {selectedTag
                    ? `Bài viết gắn thẻ "${selectedTagName}"`
                    : searchQuery
                    ? `Kết quả tìm kiếm cho "${searchQuery}"`
                    : 'Bài viết mới nhất'}
                </Title>
                {(selectedTag || searchQuery) && (
                  <Button
                    type="link"
                    onClick={() => {
                      loadPosts({ tag: '', search: '' });
                    }}
                    style={{ fontSize: 14, padding: 0 }}
                  >
                    Xóa bộ lọc
                  </Button>
                )}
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
                        {post.tags.map((tagObj) => {
                          const isSelected = selectedTag === tagObj.slug;
                          return (
                            <Tag
                              key={tagObj.id || tagObj.slug}
                              color={isSelected ? 'blue' : tagObj.name.includes('MAY') ? 'magenta' : 'default'}
                              className={styles.tag}
                              style={{ cursor: 'pointer' }}
                              onClick={(e) => {
                                e.stopPropagation();
                                if (isSelected) {
                                  loadPosts({ tag: '' });
                                } else {
                                  loadPosts({ tag: tagObj.slug });
                                }
                              }}
                            >
                              {tagObj.name}
                            </Tag>
                          );
                        })}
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

                            <Tooltip
                              title={`Bookmark: ${post.stats.bookmarks}`}
                            >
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

                            <Tooltip
                              title={`Bình luận: ${post.stats.comments}`}
                            >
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
                          <Space size={6} align="center">
                            <div
                              style={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                lineHeight: 1,
                              }}
                            >
                              <CaretUpFilled
                                style={{
                                  fontSize: 11,
                                  color: '#8c8c8c',
                                  cursor: 'pointer',
                                  marginBottom: -2,
                                }}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleVote(post.id, 1);
                                }}
                              />
                              <CaretDownFilled
                                style={{
                                  fontSize: 11,
                                  color: '#8c8c8c',
                                  cursor: 'pointer',
                                  marginTop: -2,
                                }}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleVote(post.id, -1);
                                }}
                              />
                            </div>
                            <span
                              style={{
                                fontSize: 14,
                                fontWeight: 500,
                                color: '#8c8c8c',
                                lineHeight: 1,
                              }}
                            >
                              {post.stats.upvotes}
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
                  total={displayPosts.length}
                  pageSize={10}
                  showSizeChanger={false}
                />
              </div>
            </div>
            </Spin>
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
                  {sidebarQuestions.map((q, i) => (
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
                {topAuthors.map((author, i) => (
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
                  TAGS PHỔ BIÊN
                </Title>
                <Divider className={styles.widgetDivider} />
                <div className={styles.tagsCloud}>
                  {popularTags.map((tag) => {
                    const isSelected = selectedTag === tag.slug;
                    return (
                      <Tag
                        key={tag.id}
                        className={styles.cloudTag}
                        color={isSelected ? 'blue' : 'default'}
                        onClick={() => {
                          if (isSelected) {
                            loadPosts({ tag: '' });
                          } else {
                            loadPosts({ tag: tag.slug });
                          }
                        }}
                      >
                        {tag.name}{' '}
                        <span className={styles.tagCount}>{tag.postCount || 0}</span>
                      </Tag>
                    );
                  })}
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
