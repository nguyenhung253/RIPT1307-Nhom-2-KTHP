import Footer from '@/components/Footer';
import {
  BookOutlined,
  CaretDownOutlined,
  CaretUpOutlined,
  EyeOutlined,
  FacebookFilled,
  FontSizeOutlined,
  LikeOutlined,
  MessageOutlined,
  TwitterSquareFilled,
  StarFilled,
  TeamOutlined,
  EditOutlined,
} from '@ant-design/icons';
import { useModel, useParams, history } from '@umijs/max';
import {
  Anchor,
  Avatar,
  Button,
  Card,
  Col,
  Divider,
  Form,
  Input,
  Row,
  Space,
  Tag,
  Typography,
  Spin,
} from 'antd';
import React, { useEffect, useState, useMemo } from 'react';
import styles from './index.less';

const { Title, Text, Paragraph } = Typography;
const markdownToHtml = (text: string) => {
  return text
    .replace(
      /!\[(.*?)\]\((.*?)\)/g,
      '<img src="$2" alt="$1" style="max-width: 100%; border-radius: 6px;" />',
    )
    .replace(
      /\[(.*?)\]\((.*?)\)/g,
      '<a href="$2" target="_blank" rel="noreferrer">$1</a>',
    )
    .replace(
      /^### (.*)$/gm,
      '<h3 style="font-size: 22px; margin: 16px 0 8px;">$1</h3>',
    )
    .replace(
      /^## (.*)$/gm,
      '<h2 style="font-size: 26px; margin: 18px 0 10px;">$1</h2>',
    )
    .replace(
      /^# (.*)$/gm,
      '<h1 style="font-size: 32px; margin: 20px 0 12px;">$1</h1>',
    )
    .replace(
      /^> (.*)$/gm,
      '<blockquote style="border-left: 4px solid #d9d9d9; padding-left: 12px; color: #666; margin: 12px 0;">$1</blockquote>',
    )
    .replace(/^- (.*)$/gm, '<div style="margin-left: 20px;">• $1</div>')
    .replace(/^1\. (.*)$/gm, '<div style="margin-left: 20px;">1. $1</div>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/~~(.*?)~~/g, '<del>$1</del>')
    .replace(
      /`(.*?)`/g,
      '<code style="background: #f5f5f5; padding: 2px 5px; border-radius: 4px;">$1</code>',
    )
    .replace(/\n/g, '<br />');
};

// Mock data cho bài viết liên quan
const relatedPosts = [
  {
    id: 1,
    title: 'Những thứ mình ước đã biết trước khi đi thi HSG tỉnh',
    author: 'Phạm Quang Hưng',
    readTime: '1 phút đọc',
    views: 739,
    comments: 2,
    bookmarks: 1,
    upvotes: 6,
  },
  {
    id: 2,
    title: 'ChatGPT và 10 điều tôi tệ nhất có thể xảy ra',
    author: 'Trung Đức',
    readTime: '1 phút đọc',
    views: 1400,
    comments: 1,
    bookmarks: 0,
    upvotes: 17,
  },
  {
    id: 3,
    title: 'Observable sinh ra không phải để làm tất cả mọi thứ',
    author: 'Cần Khắc Nguyên',
    readTime: '6 phút đọc',
    views: 741,
    comments: 1,
    bookmarks: 8,
    upvotes: 6,
  },
  {
    id: 4,
    title: 'Observable là gì? Cách tạo ra Observable',
    author: 'Nguyễn Văn Thuận',
    readTime: '4 phút đọc',
    views: 4500,
    comments: 1,
    bookmarks: 0,
    upvotes: 1,
  },
];

const postTags = [
  { id: 'claude', name: 'Claude', slug: 'claude' },
  { id: 'aicoding', name: 'AICoding', slug: 'aicoding' },
  { id: 'gpt4o', name: 'GPT4o', slug: 'gpt4o' },
  { id: 'grok3', name: 'Grok3', slug: 'grok3' },
  { id: 'gemini-2-5', name: 'Gemini 2.5', slug: 'gemini-2-5' },
];

// Mock data cho comments
const mockComments = [
  {
    id: 1,
    author: 'Nguyễn Văn An',
    avatar:
      'https://mayweddingstudio.vn/wp-content/uploads/anh-avatar-fb-dep-9.webp',
    time: '2 giờ trước',
    content: 'Nói thế ai chẳng nói được ',
    likes: 5,
  },
  {
    id: 2,
    author: 'Dev Gà',
    avatar:
      'https://wp-cms-media.s3.ap-east-1.amazonaws.com/lay_anh_dai_dien_facebook_dep_67_92644cd582.jpg',
    time: '5 giờ trước',
    content:
      'Mình đang gặp vấn đề tương tự với PHP-FPM. Bài viết này giúp mình hiểu rõ hơn về cách config. Thanks!',
    likes: 3,
  },
];

const PostDetail: React.FC = () => {
  const { id } = useParams();
  const [showAvatar, setShowAvatar] = useState(false);
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const {
    posts,
    loadPosts,
    currentPost,
    loadPostDetail,
    votePost,
    addComment,
    addReply,
    voteComment,
    voteReply,
    loading,
  } = useModel('post.post');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowAvatar(true);
      } else {
        setShowAvatar(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    loadPostDetail(id);
    if (!posts || posts.length === 0) {
      loadPosts();
    }
  }, [id]);

  const displayRelatedPosts = useMemo(() => {
    if (!posts || posts.length === 0) {
      return relatedPosts;
    }

    const currentTags = currentPost?.tags || [];
    const otherPosts = posts.filter((p) => String(p.id) !== String(id));

    if (otherPosts.length === 0) {
      return relatedPosts;
    }

    // Score posts based on tag overlap
    const scored = otherPosts.map((p) => {
      const currentSlugs = currentTags.map((t: any) => t.slug);
      const overlap = (p.tags || []).filter((tag: any) => currentSlugs.includes(tag.slug)).length;
      return { post: p, score: overlap };
    });

    // Sort by overlap score descending
    scored.sort((a, b) => b.score - a.score);

    return scored.slice(0, 4).map(({ post }) => ({
      id: post.id,
      title: post.title,
      author: post.author?.fullName || 'Người dùng ẩn danh',
      readTime: '2 phút đọc',
      views: post.viewCount || 0,
      comments: post.commentCount || 0,
      bookmarks: 0,
      upvotes: post.voteCount || 0,
    }));
  }, [posts, currentPost, id]);

  const isMockPostId = ['1', '2', '3', '4', '5', '6', '7', '8'].includes(
    String(id),
  );

  if (loading) {
    return (
      <div className={styles.container}>
        <div style={{ padding: 100, textAlign: 'center' }}>
          <Spin size="large" tip="Đang tải bài viết..." />
        </div>
      </div>
    );
  }

  if (!currentPost && !isMockPostId) {
    return (
      <div className={styles.container}>
        <div style={{ padding: 40, textAlign: 'center' }}>
          Không tìm thấy bài viết hoặc bài viết chưa có trên hệ thống.
        </div>
      </div>
    );
  }

  const detailTitle = currentPost
    ? currentPost.title
    : 'Ám ảnh "502 Bad Gateway": Giải phẫu PHP-FPM và nghệ thuật tối ưu Server chịu tải cao';

  const detailTags = currentPost ? currentPost.tags : postTags;

  const detailStats = currentPost
    ? {
        views: 0,
        comments: currentPost.commentCount,
        bookmarks: 0,
      }
    : {
        views: 23,
        comments: 1,
        bookmarks: 1,
      };

  const createdTocItems = currentPost?.content
    ? currentPost.content
        .split('\n')
        .filter((line) => /^#{1,3}\s/.test(line))
        .map((line, index) => ({
          key: String(index + 1),
          title: line.replace(/^#{1,3}\s/, ''),
        }))
    : [];
  return (
    <>
      <Spin spinning={loading} size="large">
        <div className={styles.container}>
        <Row gutter={[32, 0]}>
          {/* Left Column: Floating Action Bar */}
          <Col xs={0} md={2} className={styles.leftCol}>
            <div className={styles.floatingBar}>
              <div
                className={`${styles.avatarWrapper} ${
                  showAvatar ? styles.show : ''
                }`}
              >
                {currentPost ? (
                  currentPost.author?.avatarUrl ? (
                    <Avatar
                      size={48}
                      src={currentPost.author.avatarUrl}
                      style={{
                        border: '1px solid #e0e0e0',
                      }}
                    />
                  ) : (
                    <Avatar
                      size={48}
                      style={{
                        backgroundColor: '#fff',
                        color: '#5488c7',
                        border: '1px solid #e0e0e0',
                        fontSize: 22,
                      }}
                    >
                      {currentPost.author?.fullName?.charAt(0).toUpperCase() ||
                        'M'}
                    </Avatar>
                  )
                ) : (
                  <Avatar
                    size={48}
                    src="https://phongvu.vn/cong-nghe/wp-content/uploads/2024/09/Meme-meo-gian-doi-4.jpg"
                  />
                )}
              </div>

              <div className={styles.actionItem}>
                <CaretUpOutlined
                  className={styles.iconBtn}
                  onClick={() => {
                    if (currentPost) {
                      votePost(1);
                    }
                  }}
                />

                <div className={styles.voteCount}>
                  {currentPost ? currentPost.voteCount : 0}
                </div>

                <CaretDownOutlined
                  className={styles.iconBtn}
                  onClick={() => {
                    if (currentPost) {
                      votePost(-1);
                    }
                  }}
                />
              </div>

              <div className={styles.actionItem}>
                <div className={styles.iconCircle}>
                  <BookOutlined />
                </div>
              </div>

              <div className={styles.actionItem}>
                <div className={styles.iconCircle}>
                  <FontSizeOutlined />
                </div>
              </div>

              <div className={styles.actionItem}>
                <div className={styles.iconCircle}>
                  <FacebookFilled style={{ color: '#1877f2' }} />
                </div>
              </div>

              <div className={styles.actionItem}>
                <div className={styles.iconCircle}>
                  <TwitterSquareFilled style={{ color: '#1da1f2' }} />
                </div>
              </div>
            </div>
          </Col>

          {/* Center Column: Main Content */}
          <Col xs={24} md={16} className={styles.centerCol}>
            <div className={styles.postHeader}>
              <Row align="middle" justify="space-between">
                <Col>
                  <Space align="center" size="middle">
                    {currentPost ? (
                      currentPost.author?.avatarUrl ? (
                        <Avatar
                          size={48}
                          src={currentPost.author.avatarUrl}
                          style={{
                            border: '1px solid #e0e0e0',
                          }}
                        />
                      ) : (
                        <Avatar
                          size={48}
                          style={{
                            backgroundColor: '#fff',
                            color: '#5488c7',
                            border: '1px solid #e0e0e0',
                            fontSize: 22,
                          }}
                        >
                          {currentPost.author?.fullName?.charAt(0).toUpperCase() || 'M'}
                        </Avatar>
                      )
                    ) : (
                      <Avatar
                        size={48}
                        src="https://phongvu.vn/cong-nghe/wp-content/uploads/2024/09/Meme-meo-gian-doi-4.jpg"
                      />
                    )}
                    <div>
                      <Space align="baseline">
                        <Text strong className={styles.authorName}>
                          {currentPost?.author?.fullName || 'Nguyễn Huy Hoàng'}
                        </Text>

                        <Text type="secondary" className={styles.authorHandle}>
                          @{currentPost?.author?.id || 'anonymous'}
                        </Text>

                        {!currentPost && (
                          <Button size="small" className={styles.followBtn}>
                            Theo dõi
                          </Button>
                        )}
                      </Space>
                      <div className={styles.authorStats}>
                        <Space size="middle">
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <StarFilled style={{ color: '#ffc53d', fontSize: 14 }} />{' '}
                            {currentPost ? 0 : '6.5K'}
                          </span>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <TeamOutlined style={{ color: '#8c8c8c', fontSize: 14 }} />{' '}
                            {currentPost ? 0 : 92}
                          </span>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <EditOutlined style={{ color: '#8c8c8c', fontSize: 14 }} />{' '}
                            {currentPost ? 1 : 454}
                          </span>
                        </Space>
                      </div>
                    </div>
                  </Space>
                </Col>
                <Col style={{ textAlign: 'right' }}>
                  <Text type="secondary" className={styles.publishMeta}>
                    {currentPost
                      ? 'Đã đăng vừa xong - 1 phút đọc'
                      : 'Đã đăng vào khoảng 6 giờ trước - 9 phút đọc'}
                  </Text>
                  <div className={styles.postStats}>
                    <Space size="large">
                      <span>
                        <EyeOutlined /> {detailStats.views}
                      </span>
                      <span>
                        <MessageOutlined /> {detailStats.comments}
                      </span>
                      <span>
                        <BookOutlined /> {detailStats.bookmarks}
                      </span>
                    </Space>
                  </div>
                </Col>
              </Row>
            </div>

            <Title level={1} className={styles.postTitle}>
              {detailTitle}
            </Title>

            <div className={styles.postContent}>
              {currentPost ? (
                <div
                  dangerouslySetInnerHTML={{
                    __html: markdownToHtml(currentPost.content || ''),
                  }}
                />
              ) : (
                <>
                  <Paragraph>Chào anh em cộng đồng QStack!</Paragraph>
                  <Paragraph>
                    Khi mới học code Laravel, chúng ta thường gõ{' '}
                    <Text code>php artisan serve</Text>, thấy web chạy ầm ầm và
                    tự nhủ: &quot;Dễ ợt!&quot;.
                  </Paragraph>
                  <Paragraph>
                    Nhưng khi đưa ứng dụng lên Production (chạy thực tế), bạn
                    không thể dùng lệnh đó mãi được. Đó là lúc chúng ta làm quen
                    với mô hình Nginx đứng trước và PHP-FPM đứng sau xử lý code.
                    Mọi thứ tưởng chừng êm đềm cho đến một ngày đẹp trời, app
                    của bạn có chương trình Sale, traffic tăng vọt và đùng...
                    &quot;502 Bad Gateway&quot; hiện ra trắng xóa màn hình. Bạn
                    toát mồ hôi hột restart lại service, nó sống lại được vài
                    phút rồi lại chết tiếp.
                  </Paragraph>
                  <Title level={2} id="section-1">
                    1. Cỗ máy thời gian: Tại sao chúng ta cần PHP-FPM?
                  </Title>
                  <Paragraph>
                    Để hiểu tận gốc rễ, hãy lùi lại một chút về thời kỳ đồ đá
                    của Web. Ngày xưa, khi Web chủ yếu là các trang HTML tĩnh,
                    Web Server (như Apache) chỉ việc đọc file và trả về cho
                    Client.
                  </Paragraph>
                  <Paragraph>
                    Khi PHP ra đời để tạo web động, Apache cần một cách để giao
                    tiếp với script PHP. Ban đầu người ta dùng CGI (Common
                    Gateway Interface). Cách hoạt động của CGI cực kỳ &quot;cục
                    súc&quot;: Với mỗi request tới, nó tạo ra một process mới
                    hoàn toàn, load cấu hình PHP, chạy script, trả kết quả rồi
                    hủy process đó đi.
                  </Paragraph>

                  <Title level={2} id="section-2">
                    2. Mô hình Nginx và PHP-FPM: Lễ tân và Nhà bếp
                  </Title>
                  <Paragraph>
                    Hãy tưởng tượng Server của bạn như một nhà hàng:
                  </Paragraph>
                  <ul>
                    <li>
                      <strong>Nginx</strong> là anh chàng Lễ tân kiêm chạy bàn.
                      Rất nhanh nhẹn, có thể nhận hàng ngàn order cùng lúc, phục
                      vụ luôn các món nước giải khát đóng chai (Static files như
                      ảnh, css, js).
                    </li>
                    <li>
                      <strong>PHP-FPM</strong> là khu vực Nhà bếp. Đây là nơi
                      chế biến các món ăn phức tạp (thực thi code PHP, query
                      database).
                    </li>
                  </ul>

                  <Title level={2} id="section-3">
                    3. Nghệ thuật config PHP-FPM: Đừng để mặc định!
                  </Title>
                  <Paragraph>
                    Vấn đề lớn nhất khiến server sập là do cấu hình mặc định của
                    PHP-FPM thường được thiết lập rất an toàn và nhỏ gọn, không
                    phù hợp cho môi trường Production thực tế.
                  </Paragraph>

                  <Title level={2} id="section-4">
                    4. Tuyệt chiêu &quot;Xương máu&quot; bảo vệ Server
                  </Title>
                  <Paragraph>
                    Sử dụng các công cụ cache như Redis hoặc Memcached để giảm
                    tải cho DB. Giới hạn timeout chặt chẽ để process không bị
                    treo vĩnh viễn.
                  </Paragraph>

                  <Title level={2} id="section-5">
                    5. Lời kết
                  </Title>
                  <Paragraph>
                    Tối ưu Server là một nghệ thuật và người quản trị hệ thống
                    là một nghệ sĩ. Chúc các bạn may mắn trong đợt tải cao sắp
                    tới!
                  </Paragraph>
                </>
              )}

              {/* Tags Section */}
              <Divider style={{ margin: '28px 0 24px' }} />
              <div className={styles.tagsSection}>
                <Space size={[8, 12]} wrap>
                  {detailTags.map((tag: any) => (
                    <Tag key={tag.id || tag.slug} className={styles.postTag}>
                      {tag.name}
                    </Tag>
                  ))}
                </Space>
              </div>

              <Divider style={{ margin: '14px 0' }} />
              <Text type="secondary" style={{ fontSize: 14 }}>
                All rights reserved
              </Text>
            </div>
          </Col>

          {}
          <Col xs={0} md={6} className={styles.rightCol}>
            <div className={styles.tocWrapper}>
              <Text type="secondary" className={styles.tocTitle}>
                MỤC LỤC
              </Text>
              <Divider className={styles.tocDivider} />
              {currentPost ? (
                createdTocItems.length > 0 ? (
                  <div>
                    {createdTocItems.map((item, index) => (
                      <div
                        key={item.key}
                        style={{
                          fontSize: 14,
                          marginBottom: 12,
                          color: '#333',
                          cursor: 'pointer',
                        }}
                      >
                        {index + 1}. {item.title}
                      </div>
                    ))}
                  </div>
                ) : (
                  <Text type="secondary">Bài viết vừa tạo</Text>
                )
              ) : (
                <Anchor
                  affix={false}
                  items={[
                    {
                      key: '1',
                      href: '#section-1',
                      title:
                        '1. Cỗ máy thời gian: Tại sao chúng ta cần PHP-FPM?',
                    },
                    {
                      key: '2',
                      href: '#section-2',
                      title: '2. Mô hình Nginx và PHP-FPM: Lễ tân và Nhà bếp',
                    },
                    {
                      key: '3',
                      href: '#section-3',
                      title: '3. Nghệ thuật config PHP-FPM: Đừng để mặc định!',
                    },
                    {
                      key: '4',
                      href: '#section-4',
                      title: '4. Tuyệt chiêu "Xương máu" bảo vệ Server',
                    },
                    {
                      key: '5',
                      href: '#section-5',
                      title: '5. Lời kết',
                    },
                  ]}
                />
              )}
            </div>
          </Col>
        </Row>

        {}
        <div className={styles.relatedSection}>
          <Title level={3} className={styles.relatedTitle}>
            Bài viết liên quan
          </Title>
          <Row gutter={[16, 16]}>
            {displayRelatedPosts.map((post) => (
              <Col xs={24} sm={12} md={6} key={post.id}>
                <Card
                  hoverable
                  className={styles.relatedCard}
                  bodyStyle={{ padding: '16px' }}
                  onClick={() => history.push(`/post/${post.id}`)}
                >
                  <Title level={5} className={styles.relatedPostTitle}>
                    {post.title}
                  </Title>
                  <div className={styles.relatedPostMeta}>
                    <Text type="secondary" style={{ fontSize: 13 }}>
                      {post.author}
                    </Text>
                    <br />
                    <Text type="secondary" style={{ fontSize: 13 }}>
                      {post.readTime}
                    </Text>
                  </div>
                  <div className={styles.relatedPostStats}>
                    <Space size="middle">
                      <span>
                        <EyeOutlined /> {post.views}
                      </span>
                      <span>
                        <MessageOutlined /> {post.comments}
                      </span>
                      <span>
                        <BookOutlined /> {post.bookmarks}
                      </span>
                      <span>
                        <CaretUpOutlined /> {post.upvotes}
                      </span>
                    </Space>
                  </div>
                </Card>
              </Col>
            ))}
          </Row>
        </div>

        {/* Comments Section */}
        <div className={styles.commentsSection}>
          <Title level={3} className={styles.commentsTitle}>
            Bình luận
          </Title>

          {currentPost ? (
            <>
              <Form
                layout="vertical"
                onFinish={(values: { comment: string }) => {
                  addComment(values.comment);
                }}
              >
                <Form.Item
                  name="comment"
                  rules={[
                    {
                      required: true,
                      message: 'Vui lòng nhập bình luận',
                    },
                  ]}
                >
                  <Input.TextArea
                    rows={3}
                    placeholder="Nhập bình luận của bạn..."
                  />
                </Form.Item>

                <Button type="primary" htmlType="submit">
                  Gửi bình luận
                </Button>
              </Form>

              <Divider style={{ margin: '24px 0' }} />

              {(currentPost.comments || []).map((comment) => (
                <div key={comment.id} className={styles.commentItem}>
                  <div className={styles.commentWrapper}>
                    <Avatar
                      size={40}
                      src={
                        typeof comment.author === 'object'
                          ? comment.author?.avatarUrl
                          : undefined
                      }
                      style={{
                        flexShrink: 0,
                        backgroundColor: '#1677ff',
                      }}
                    >
                      {typeof comment.author === 'string'
                        ? comment.author.charAt(0).toUpperCase()
                        : comment.author?.fullName?.charAt(0).toUpperCase() ||
                          'M'}
                    </Avatar>

                    <div className={styles.commentContent}>
                      <div className={styles.commentHeader}>
                        <Space size={8} align="center">
                          <Text strong className={styles.commentAuthor}>
                            {typeof comment.author === 'string'
                              ? comment.author
                              : comment.author?.fullName ||
                                'Người dùng ẩn danh'}
                          </Text>
                          <Text type="secondary" className={styles.commentTime}>
                            {new Date(comment.createdAt).toLocaleDateString(
                              'vi-VN',
                            )}
                          </Text>
                        </Space>
                      </div>

                      <Paragraph className={styles.commentText}>
                        {comment.content}
                      </Paragraph>

                      <div className={styles.commentActions}>
                        <Space size={16}>
                          <Space size={4} align="center" style={{ marginRight: 8 }}>
                            <Button
                              type="text"
                              size="small"
                              style={{ padding: 4 }}
                              onClick={() => voteComment(comment.id, 1)}
                            >
                              <CaretUpOutlined style={{ fontSize: 16 }} />
                            </Button>
                            <Text strong style={{ fontSize: 14, minWidth: 16, textAlign: 'center', color: '#555' }}>
                              {comment.voteCount || 0}
                            </Text>
                            <Button
                              type="text"
                              size="small"
                              style={{ padding: 4 }}
                              onClick={() => voteComment(comment.id, -1)}
                            >
                              <CaretDownOutlined style={{ fontSize: 16 }} />
                            </Button>
                          </Space>

                          <Button
                            type="text"
                            size="small"
                            className={styles.replyBtn}
                            onClick={() => {
                              if (replyingTo === comment.id) {
                                setReplyingTo(null); // Đóng form nếu đang mở
                              } else {
                                setReplyingTo(comment.id); // Mở form cho comment này
                              }
                            }}
                          >
                            {replyingTo === comment.id ? 'Hủy' : 'Trả lời'}
                          </Button>

                          <Button
                            type="text"
                            size="small"
                            className={styles.shareBtn}
                          >
                            Chia sẻ
                          </Button>

                          <Button
                            type="text"
                            size="small"
                            className={styles.moreBtn}
                            icon={<span>•••</span>}
                          />
                        </Space>
                      </div>

                      {(comment.replies || []).map((reply) => (
                        <div key={reply.id} className={styles.replyItem}>
                          <Avatar
                            size={32}
                            src={
                              typeof reply.author === 'object'
                                ? reply.author?.avatarUrl
                                : undefined
                            }
                            style={{
                              flexShrink: 0,
                              backgroundColor: '#52c41a',
                            }}
                          >
                            {typeof reply.author === 'string'
                              ? reply.author.charAt(0).toUpperCase()
                              : reply.author?.fullName
                                  ?.charAt(0)
                                  .toUpperCase() || 'R'}
                          </Avatar>

                          <div className={styles.replyContent}>
                            <div className={styles.replyHeader}>
                              <Space size={8} align="center">
                                <Text strong className={styles.replyAuthor}>
                                  {typeof reply.author === 'string'
                                    ? reply.author
                                    : reply.author?.fullName ||
                                      'Người dùng ẩn danh'}
                                </Text>
                                <Text
                                  type="secondary"
                                  className={styles.replyTime}
                                >
                                  {new Date(reply.createdAt).toLocaleDateString(
                                    'vi-VN',
                                  )}
                                </Text>
                              </Space>
                            </div>

                            <Paragraph className={styles.replyText}>
                              {reply.content}
                            </Paragraph>

                            <div className={styles.replyActions}>
                              <Space size={12}>
                                <Space size={2} align="center" style={{ marginRight: 6 }}>
                                  <Button
                                    type="text"
                                    size="small"
                                    style={{ padding: 2 }}
                                    onClick={() => voteReply(comment.id, reply.id, 1)}
                                  >
                                    <CaretUpOutlined style={{ fontSize: 14 }} />
                                  </Button>
                                  <Text strong style={{ fontSize: 13, minWidth: 12, textAlign: 'center', color: '#666' }}>
                                    {reply.voteCount || 0}
                                  </Text>
                                  <Button
                                    type="text"
                                    size="small"
                                    style={{ padding: 2 }}
                                    onClick={() => voteReply(comment.id, reply.id, -1)}
                                  >
                                    <CaretDownOutlined style={{ fontSize: 14 }} />
                                  </Button>
                                </Space>
                                <Button
                                  type="text"
                                  size="small"
                                  className={styles.replyBtn}
                                >
                                  Trả lời
                                </Button>
                                <Button
                                  type="text"
                                  size="small"
                                  className={styles.shareBtn}
                                >
                                  Chia sẻ
                                </Button>
                                <Button
                                  type="text"
                                  size="small"
                                  className={styles.moreBtn}
                                  icon={<span>•••</span>}
                                />
                              </Space>
                            </div>
                          </div>
                        </div>
                      ))}

                      {replyingTo === comment.id && (
                        <Form
                          layout="vertical"
                          className={styles.replyForm}
                          onFinish={(values: { reply: string }) => {
                            addReply(comment.id, values.reply);
                            setReplyingTo(null);
                          }}
                        >
                          <Form.Item
                            name="reply"
                            style={{ marginBottom: 8 }}
                            rules={[
                              {
                                required: true,
                                message: 'Vui lòng nhập nội dung trả lời',
                              },
                            ]}
                          >
                            <Input.TextArea
                              rows={2}
                              placeholder="Viết câu trả lời..."
                              className={styles.replyInput}
                              autoFocus
                            />
                          </Form.Item>

                          <Space>
                            <Button
                              size="small"
                              type="primary"
                              htmlType="submit"
                              className={styles.replySubmitBtn}
                            >
                              Gửi
                            </Button>
                            <Button
                              size="small"
                              onClick={() => setReplyingTo(null)}
                            >
                              Hủy
                            </Button>
                          </Space>
                        </Form>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </>
          ) : (
            <>
              {mockComments.length > 0 ? (
                <div className={styles.commentsList}>
                  {mockComments.map((comment) => (
                    <div key={comment.id} className={styles.commentItem}>
                      <Avatar src={comment.avatar} size={48} />

                      <div className={styles.commentContent}>
                        <div className={styles.commentHeader}>
                          <Text strong className={styles.commentAuthor}>
                            {comment.author}
                          </Text>

                          <Text type="secondary" className={styles.commentTime}>
                            {comment.time}
                          </Text>
                        </div>

                        <Paragraph className={styles.commentText}>
                          {comment.content}
                        </Paragraph>

                        <div className={styles.commentActions}>
                          <Button
                            type="text"
                            size="small"
                            className={styles.likeBtn}
                          >
                            <LikeOutlined /> {comment.likes}
                          </Button>

                          <Button type="text" size="small">
                            Trả lời
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}

              <Divider style={{ margin: '24px 0' }} />

              <div className={styles.commentForm}>
                <Text type="secondary" className={styles.loginPrompt}>
                  💬 Đăng nhập để bình luận
                </Text>
              </div>
            </>
          )}
        </div>
        </div>
      </Spin>
      <Footer />
    </>
  );
};

export default PostDetail;
