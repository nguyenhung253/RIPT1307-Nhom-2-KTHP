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
// Chuyển đổi markdown sang html để hiển thị
const markdownToHtml = (text: string) => {
  let headingCount = 0;
  return text
    // 1. Khối mã code định dạng (```ngôn-ngữ ... ```)
    .replace(/```(\w*)\r?\n([\s\S]*?)\r?\n```/g, (match, lang, code) => {
      const safeCode = code
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/\n/g, '__QSTACK_NL__')
        .replace(/\r/g, '');
      return `<pre style="background: #f6f8fa; padding: 16px; border-radius: 6px; overflow-x: auto; font-family: SFMono-Regular, Consolas, 'Liberation Mono', Menlo, monospace; font-size: 14px; line-height: 1.6; border: 1px solid #e1e4e8; margin: 16px 0; position: relative; max-width: 100%;"><button onclick="navigator.clipboard.writeText(this.parentElement.querySelector('code').innerText); this.innerText='Copied!'; setTimeout(() => this.innerText='Copy', 2000)" style="position: absolute; right: 8px; top: 8px; background: rgba(255,255,255,0.85); border: 1px solid #d1d5db; border-radius: 6px; padding: 4px 8px; cursor: pointer; font-size: 12px; font-family: sans-serif; transition: all 0.2s;" onmouseover="this.style.background='#fff'; this.style.borderColor='#9ca3af'" onmouseout="this.style.background='rgba(255,255,255,0.85)'; this.style.borderColor='#d1d5db'">Copy</button><code class="language-${lang}" style="background: none; padding: 0; border-radius: 0; white-space: pre;">${safeCode}</code></pre>`;
    })
    // 2. Hình ảnh
    .replace(
      /!\[(.*?)\]\((.*?)\)/g,
      '<img src="$2" alt="$1" style="max-width: 100%; border-radius: 6px;" />',
    )
    // 3. Đường dẫn liên kết
    .replace(
      /\[(.*?)\]\((.*?)\)/g,
      '<a href="$2" target="_blank" rel="noreferrer">$1</a>',
    )
    // 4. Tiêu đề (Headings H1-H3) để hiển thị trong mục lục
    .replace(/^(#{1,3})\s(.*)$/gm, (match, hashes, title) => {
      headingCount++;
      const id = `toc-heading-${headingCount}`;
      const level = hashes.length;
      if (level === 3) {
        return `<h3 id="${id}" style="font-size: 20px; margin: 16px 0 8px; font-weight: 600;">${title}</h3>`;
      } else if (level === 2) {
        return `<h2 id="${id}" style="font-size: 24px; margin: 18px 0 10px; font-weight: 600; border-bottom: 1px solid #eee; padding-bottom: 5px;">${title}</h2>`;
      } else {
        return `<h1 id="${id}" style="font-size: 28px; margin: 20px 0 12px; font-weight: 700;">${title}</h1>`;
      }
    })
    // 5. Trích dẫn (Blockquotes)
    .replace(
      /^> (.*)$/gm,
      '<blockquote style="border-left: 4px solid #1677ff; padding: 8px 16px; background: #f0f7ff; color: #4b5563; margin: 12px 0; border-radius: 0 6px 6px 0;">$1</blockquote>',
    )
    // 6. Danh sách không thứ tự và có thứ tự (Lists)
    .replace(/^- (.*)$/gm, '<div style="margin-left: 20px; margin-bottom: 4px;">• $1</div>')
    .replace(/^1\. (.*)$/gm, '<div style="margin-left: 20px; margin-bottom: 4px;">1. $1</div>')
    // 7. Chữ in đậm, in nghiêng, gạch ngang
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/~~(.*?)~~/g, '<del>$1</del>')
    // 8. Định dạng inline code hoặc khối mã với ký tự backtick
    .replace(/`([\s\S]*?)`/g, (match, content) => {
      if (content.includes('\n')) {
        const safeCode = content
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/\n/g, '__QSTACK_NL__')
          .replace(/\r/g, '');
        return `<pre style="background: #f6f8fa; padding: 16px; border-radius: 6px; overflow-x: auto; font-family: SFMono-Regular, Consolas, 'Liberation Mono', Menlo, monospace; font-size: 14px; line-height: 1.6; border: 1px solid #e1e4e8; margin: 16px 0; position: relative; max-width: 100%;"><button onclick="navigator.clipboard.writeText(this.parentElement.querySelector('code').innerText); this.innerText='Copied!'; setTimeout(() => this.innerText='Copy', 2000)" style="position: absolute; right: 8px; top: 8px; background: rgba(255,255,255,0.85); border: 1px solid #d1d5db; border-radius: 6px; padding: 4px 8px; cursor: pointer; font-size: 12px; font-family: sans-serif; transition: all 0.2s;" onmouseover="this.style.background='#fff'; this.style.borderColor='#9ca3af'" onmouseout="this.style.background='rgba(255,255,255,0.85)'; this.style.borderColor='#d1d5db'">Copy</button><code style="background: none; padding: 0; border-radius: 0; white-space: pre;">${safeCode}</code></pre>`;
      } else {
        return `<code style="background: #f1f5f9; padding: 2px 6px; border-radius: 4px; font-family: monospace; font-size: 13px; color: #0f172a; border: 1px solid #e2e8f0;">${content}</code>`;
      }
    })
    // 9. Chuyển đổi ký tự xuống dòng thành thẻ <br />
    .replace(/\n/g, '<br />')
    // 10. Khôi phục lại ký tự xuống dòng trong các khối mã code
    .replace(/__QSTACK_NL__/g, '\n');
};



const PostDetail: React.FC = () => {
  const { id } = useParams();
  const { user } = useModel('auth.auth');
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
      return [];
    }

    const currentTags = currentPost?.tags || [];
    const otherPosts = posts.filter((p) => String(p.id) !== String(id));

    if (otherPosts.length === 0) {
      return [];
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

  const createdTocItems = useMemo(() => {
    if (!currentPost?.content) return [];
    const lines = currentPost.content.split('\n');
    const items: { key: string; href: string; title: string }[] = [];
    let headingCount = 0;
    for (const line of lines) {
      if (/^#{1,3}\s/.test(line)) {
        headingCount++;
        const title = line.replace(/^#{1,3}\s/, '').trim();
        items.push({
          key: String(headingCount),
          href: `#toc-heading-${headingCount}`,
          title: `${headingCount}. ${title}`,
        });
      }
    }
    return items;
  }, [currentPost?.content]);



  if (loading) {
    return (
      <div className={styles.container}>
        <div style={{ padding: 100, textAlign: 'center' }}>
          <Spin size="large" tip="Đang tải bài viết..." />
        </div>
      </div>
    );
  }

  if (!currentPost) {
    return (
      <div className={styles.container}>
        <div style={{ padding: 40, textAlign: 'center' }}>
          Không tìm thấy bài viết hoặc bài viết chưa có trên hệ thống.
        </div>
      </div>
    );
  }

  const detailTitle = currentPost.title;
  const detailTags = currentPost.tags || [];
  const detailStats = {
    views: currentPost.viewCount || 0,
    comments: currentPost.commentCount || 0,
    bookmarks: 0,
  };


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
                {currentPost.author?.avatarUrl ? (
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
                  {currentPost.voteCount || 0}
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
                    {currentPost.author?.avatarUrl ? (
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
                    )}
                    <div>
                      <Space align="baseline">
                        <Text strong className={styles.authorName}>
                          {currentPost.author?.fullName || 'Người dùng QStack'}
                        </Text>

                        <Text type="secondary" className={styles.authorHandle}>
                          @{currentPost.author?.id || 'anonymous'}
                        </Text>
                      </Space>
                      <div className={styles.authorStats}>
                        <Space size="middle">
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <StarFilled style={{ color: '#ffc53d', fontSize: 14 }} />{' '}
                            0
                          </span>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <TeamOutlined style={{ color: '#8c8c8c', fontSize: 14 }} />{' '}
                            0
                          </span>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <EditOutlined style={{ color: '#8c8c8c', fontSize: 14 }} />{' '}
                            1
                          </span>
                        </Space>
                      </div>
                    </div>
                  </Space>
                </Col>
                <Col style={{ textAlign: 'right' }}>
                  <Text type="secondary" className={styles.publishMeta}>
                    Đã đăng vào ngày {new Date(currentPost.createdAt).toLocaleDateString('vi-VN')}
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
              <div
                dangerouslySetInnerHTML={{
                  __html: markdownToHtml(currentPost.content || ''),
                }}
              />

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
              {createdTocItems.length > 0 ? (
                <Anchor
                  affix={false}
                  items={createdTocItems}
                />
              ) : (
                <Text type="secondary">Bài viết không có mục lục</Text>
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

          {user ? (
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
          ) : (
            <div className={styles.commentForm}>
              <Text type="secondary" className={styles.loginPrompt}>
                💬 Đăng nhập để bình luận
              </Text>
            </div>
          )}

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

                      {user && (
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
                      )}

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

                  {replyingTo === comment.id && user && (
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
        </div>
        </div>
      </Spin>
      <Footer />
    </>
  );
};

export default PostDetail;
