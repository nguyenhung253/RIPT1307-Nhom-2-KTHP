import React, { useState, useEffect } from 'react';
import { useParams, history, useModel } from '@umijs/max';
import { Row, Col, Card, Button, Spin, Avatar, Space, Tag, Tooltip, Divider, Empty } from 'antd';
import { BookOutlined, MessageOutlined, EyeOutlined, ArrowLeftOutlined, HeartOutlined, HeartFilled } from '@ant-design/icons';
import { getPosts, voteApi } from '@/services/post';

const TagDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { tags, loadTags } = useModel('tag.tag');
  const [tag, setTag] = useState<Tag.TagItem | null>(null);
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [isFollowing, setIsFollowing] = useState<boolean>(false);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);

    const getDetails = async () => {
      try {
        let currentTags = tags;
        if (!currentTags || currentTags.length === 0) {
          currentTags = await loadTags();
        }
        const foundTag = currentTags.find((t: any) => t.slug === slug);
        if (foundTag) {
          setTag(foundTag);
        }
      } catch (err) {
        console.error('Failed to load tag details:', err);
      }
    };

    getDetails();

    // Fetch posts containing this tag
    getPosts({ tag: slug })
      .then((fetchedPosts) => {
        setPosts(fetchedPosts);
      })
      .catch((err) => {
        console.error('Failed to load posts for tag:', err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [slug]);

  if (loading && !tag) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
        <Spin size="large" tip="Đang tải thông tin chủ đề..." />
      </div>
    );
  }

  if (!tag) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <Empty description="Không tìm thấy chủ đề này" />
        <Button type="primary" onClick={() => history.push('/tags')} style={{ marginTop: '16px' }}>
          Quay lại danh sách Tags
        </Button>
      </div>
    );
  }

  return (
    <div style={{ padding: '30px', background: '#f8fafc', minHeight: '100vh', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif' }}>
      
      {/* Back Button */}
      <Button 
        type="link" 
        onClick={() => history.push('/tags')} 
        icon={<ArrowLeftOutlined />} 
        style={{ fontSize: '15px', color: '#64748b', padding: 0, marginBottom: '24px', display: 'flex', alignItems: 'center' }}
      >
        Quay lại danh sách chủ đề
      </Button>

      {/* Header Widget */}
      <Card 
        bordered={false}
        style={{ 
          background: '#ffffff', 
          borderRadius: '16px', 
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
          marginBottom: '32px',
          padding: '24px'
        }}
        bodyStyle={{ padding: 0 }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap' }}>
          <div style={{ 
            width: '100px', 
            height: '100px', 
            background: '#ffffff', 
            borderRadius: '12px', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            flexShrink: 0,
            padding: '12px',
            border: '1px solid #f1f5f9',
            boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
          }}>
            <img 
              src={tag.logo} 
              alt={tag.name} 
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              onError={(e) => {
                (e.target as HTMLImageElement).src = `https://placehold.co/100/e2e8f0/475569?text=${encodeURIComponent(tag.name)}`;
              }}
            />
          </div>

          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px', flexWrap: 'wrap' }}>
              <h1 style={{ margin: 0, fontSize: '28px', fontWeight: 700, color: '#0f172a' }}>
                {tag.name}
              </h1>
              <Button 
                type="default"
                icon={isFollowing ? <HeartFilled style={{ color: '#ef4444' }} /> : <HeartOutlined />}
                onClick={() => setIsFollowing(!isFollowing)}
                style={{ 
                  borderRadius: '8px',
                  fontWeight: 600,
                  borderColor: isFollowing ? '#fca5a5' : '#cbd5e1',
                  color: isFollowing ? '#ef4444' : '#64748b',
                  background: isFollowing ? '#fef2f2' : '#ffffff',
                }}
              >
                {isFollowing ? 'Đang theo dõi' : 'Theo dõi chủ đề'}
              </Button>
            </div>
            
            <div style={{ color: '#64748b', fontSize: '15px', fontWeight: 500 }}>
              Chủ đề về <span style={{ color: '#0f172a', fontWeight: 600 }}>{tag.name}</span>. Có <span style={{ color: '#2563eb', fontWeight: 600 }}>{tag.postsCount}</span> bài viết được gắn thẻ này.
            </div>
          </div>
        </div>
      </Card>

      <Row gutter={32}>
        {/* Left column - Posts List */}
        <Col xs={24} lg={17}>
          <div style={{ background: '#ffffff', borderRadius: '16px', padding: '24px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#0f172a', marginBottom: '24px' }}>
              Bài viết nổi bật
            </h2>

            {loading ? (
              <div style={{ textAlign: 'center', padding: '40px' }}>
                <Spin size="large" />
              </div>
            ) : posts.length === 0 ? (
              <Empty description="Chưa có bài viết nào thuộc chủ đề này" style={{ padding: '40px 0' }} />
            ) : (
              posts.map((post, index) => {
                const authorAvatar = post.author?.avatarUrl || post.author?.fullName?.charAt(0).toUpperCase() || 'U';
                const postTime = post.createdAt ? new Date(post.createdAt).toLocaleDateString('vi-VN', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                }) : 'Vừa xong';

                return (
                  <div key={post.id}>
                    {index > 0 && <Divider style={{ margin: '20px 0' }} />}
                    <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                      {authorAvatar.length === 1 ? (
                        <Avatar
                          size={40}
                          style={{
                            backgroundColor: '#eff6ff',
                            color: '#2563eb',
                            fontWeight: 600,
                            fontSize: '18px',
                            border: '1px solid #dbeafe',
                            flexShrink: 0
                          }}
                        >
                          {authorAvatar}
                        </Avatar>
                      ) : (
                        <Avatar size={40} src={authorAvatar} style={{ flexShrink: 0 }} />
                      )}
                      
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '13px', color: '#64748b', marginBottom: '4px' }}>
                          <span style={{ fontWeight: 600, color: '#475569' }}>{post.author?.fullName || 'Người dùng'}</span>
                          <span>•</span>
                          <span>{postTime}</span>
                        </div>

                        <h3 
                          style={{ 
                            fontSize: '18px', 
                            fontWeight: 600, 
                            color: '#1e293b', 
                            margin: '0 0 8px 0', 
                            cursor: 'pointer',
                            lineHeight: 1.3
                          }}
                          onClick={() => history.push(`/post/${post.id}`)}
                          onMouseEnter={(e) => (e.currentTarget.style.color = '#2563eb')}
                          onMouseLeave={(e) => (e.currentTarget.style.color = '#1e293b')}
                        >
                          {post.title}
                        </h3>

                        {/* Tags */}
                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
                          {post.tags.map((t: any) => (
                            <Tag 
                              key={t.id || t.slug} 
                              style={{ 
                                cursor: 'pointer', 
                                borderRadius: '4px',
                                border: t.slug === slug ? '1px solid #bfdbfe' : '1px solid #e2e8f0',
                                background: t.slug === slug ? '#eff6ff' : '#f8fafc',
                                color: t.slug === slug ? '#2563eb' : '#64748b',
                                fontWeight: t.slug === slug ? 600 : 400
                              }}
                              onClick={(e) => {
                                e.stopPropagation();
                                history.push(`/tags/${t.slug}`);
                              }}
                            >
                              {t.name}
                            </Tag>
                          ))}
                        </div>

                        {/* Stats */}
                        <div style={{ display: 'flex', gap: '20px', color: '#94a3b8', fontSize: '14px' }}>
                          <Space size={4}>
                            <EyeOutlined />
                            <span>0 lượt xem</span>
                          </Space>
                          <Space size={4}>
                            <MessageOutlined />
                            <span>{post.commentCount || 0} bình luận</span>
                          </Space>
                          <Space size={4}>
                            <span style={{ fontWeight: 600, color: '#64748b' }}>{post.voteCount || 0}</span> điểm
                          </Space>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </Col>

        {/* Right column - Sidebar Info */}
        <Col xs={24} lg={7}>
          <Card 
            bordered={false} 
            title={<span style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a' }}>Về chủ đề này</span>}
            style={{ 
              borderRadius: '16px', 
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
              marginBottom: '24px'
            }}
          >
            <div style={{ fontSize: '14px', color: '#475569', lineHeight: 1.5 }}>
              Tìm kiếm và chia sẻ kiến thức liên quan đến <strong>{tag.name}</strong>. Tham gia thảo luận bằng cách viết bài mới và gắn thẻ này.
            </div>
            <Divider style={{ margin: '16px 0' }} />
            <Button 
              type="primary" 
              block 
              style={{ borderRadius: '8px', fontWeight: 600, height: '40px', background: '#2563eb' }}
              onClick={() => history.push('/post/create')}
            >
              Viết bài mới
            </Button>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default TagDetailPage;
