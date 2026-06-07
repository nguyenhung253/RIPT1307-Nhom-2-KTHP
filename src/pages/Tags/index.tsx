import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Button, Select, Pagination, Spin } from 'antd';
import { history, useModel } from '@umijs/max';

const { Option } = Select;

const TagsPage: React.FC = () => {
  const { tags, loading, loadTags, handleFollowToggle } = useModel('tag.tag');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [sortBy, setSortBy] = useState<string>('followers');
  const [filterType, setFilterType] = useState<string>('all');
  const pageSize = 12; // Số lượng item hiển thị trên mỗi trang

  useEffect(() => {
    loadTags();
  }, []);

  const filteredTags = tags.filter((tag) => {
    if (filterType === 'all') return true;
    const nameLower = tag.name.toLowerCase();
    const isLanguage = [
      'javascript', 'typescript', 'python', 'java', 'c++', 'go (golang)', 'go', 'swift', 'html5', 'html', 'css', 'sass', 'css3'
    ].some(lang => nameLower.includes(lang));
    
    if (filterType === 'language') return isLanguage;
    if (filterType === 'tech') return !isLanguage;
    return true;
  });

  const sortedTags = [...filteredTags].sort((a, b) => {
    if (sortBy === 'posts') {
      return b.postsCount - a.postsCount;
    }
    if (sortBy === 'questions') {
      return b.questionsCount - a.questionsCount;
    }
    if (sortBy === 'followers') {
      return b.followersCount - a.followersCount;
    }
    return 0;
  });

  const indexOfLastItem = currentPage * pageSize;
  const indexOfFirstItem = indexOfLastItem - pageSize;
  const currentTags = sortedTags.slice(indexOfFirstItem, indexOfLastItem);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
        <Spin size="large" tip="Đang tải danh sách chủ đề..." />
      </div>
    );
  }

  return (
    <div style={{ padding: '30px', background: '#f8fafc', minHeight: '100vh', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif' }}>
      

      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        flexWrap: 'wrap',
        gap: '16px',
        marginBottom: '32px',
        borderBottom: '1px solid #e2e8f0',
        paddingBottom: '20px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ fontSize: '18px', fontWeight: 600, color: '#0f172a', letterSpacing: '0.5px' }}>
            CHỦ ĐỀ
          </span>
          <span style={{ fontSize: '15px', color: '#64748b', fontWeight: 500 }}>
            ({filteredTags.length})
          </span>
        </div>

        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: '#334155', fontSize: '14px', fontWeight: 500 }}>Loại</span>
            <Select 
              value={filterType} 
              onChange={(value) => {
                setFilterType(value);
                setCurrentPage(1);
              }} 
              style={{ width: 160 }}
            >
              <Option value="all">Tất cả các loại</Option>
              <Option value="tech">Công nghệ</Option>
              <Option value="language">Ngôn ngữ</Option>
            </Select>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: '#334155', fontSize: '14px', fontWeight: 500 }}>Sắp xếp</span>
            <Select 
              value={sortBy} 
              onChange={(value) => {
                setSortBy(value);
                setCurrentPage(1);
              }} 
              style={{ width: 160 }}
            >
              <Option value="followers">Người theo dõi</Option>
              <Option value="posts">Bài viết nhiều nhất</Option>
              <Option value="questions">Câu hỏi nhiều nhất</Option>
            </Select>
          </div>
        </div>
      </div>

      <Row gutter={[32, 32]}>
      
        {currentTags.map((tag) => (
          <Col xs={24} sm={12} md={8} lg={8} xl={8} key={tag.id}>
            <Card 
              bordered={false}
              bodyStyle={{ padding: '0px', display: 'flex', gap: '20px', alignItems: 'flex-start' }}
              style={{ background: 'transparent' }}
            >
            
              <div 
                style={{ 
                  width: '100px', 
                  height: '100px', 
                  background: '#ffffff', 
                  borderRadius: '8px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  flexShrink: 0,
                  padding: '12px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
                  border: '1px solid #f1f5f9',
                  cursor: 'pointer'
                }}
                onClick={() => history.push(`/tags/${tag.slug}`)}
              >
                <img 
                  src={tag.logo} 
                  alt={tag.name} 
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://placehold.co/100/e2e8f0/475569?text=${encodeURIComponent(tag.name)}`;
                  }}
                />
              </div>

            
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', paddingTop: '2px' }}>

                <div 
                  style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px', cursor: 'pointer' }}
                  onClick={() => history.push(`/tags/${tag.slug}`)}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="#f97316" style={{ flexShrink: 0 }}>
                    <path d="M6.18 18c0 .55-.22 1.05-.59 1.41-.37.37-.86.59-1.41.59s-1.05-.22-1.41-.59C2.41 19.05 2.18 18.55 2.18 18s.23-1.05.59-1.41c.37-.37.86-.59 1.41-.59s1.05.22 1.41.59c.37.36.59.86.59 1.41zM2.18 8.44c6.38 0 11.56 5.17 11.56 11.56h-2.91c0-4.78-3.87-8.65-8.65-8.65V8.44zM2.18 2v3.01c8.27 0 15 6.72 15 15h2.91C20.09 9.94 12.06 2 2.18 2z"/>
                  </svg>
                  <span style={{ fontWeight: 600, fontSize: '17px', color: '#0f172a', lineHeight: 1.2 }}>
                    {tag.name}
                  </span>
                </div>


                <div style={{ marginBottom: '8px', marginTop: '-4px' }}>
                  <span style={{ color: '#eab308', fontSize: '13px' }}>★</span>
                </div>


                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', fontSize: '13px', color: '#64748b' }}>
                  <div>
                    <span style={{ fontWeight: 600, color: '#334155' }}>{tag.postsCount}</span> bài viết
                  </div>
                  <div>
                    <span style={{ fontWeight: 600, color: '#334155' }}>{tag.questionsCount}</span> câu hỏi
                  </div>
                  <div style={{ color: '#94a3b8', marginTop: '1px' }}>
                    <span style={{ fontWeight: 600, color: '#64748b' }}>{tag.followersCount}</span> người theo dõi
                  </div>
                </div>


                <div style={{ marginTop: '10px' }}>
                  <Button 
                    type="default"
                    size="small"
                    onClick={() => handleFollowToggle(tag.id)}
                    style={{ 
                      borderRadius: '6px',
                      fontWeight: 600,
                      fontSize: '13px',
                      padding: '0 14px',
                      height: '30px',
                      borderColor: tag.isFollowing ? '#cbd5e1' : '#2563eb',
                      color: tag.isFollowing ? '#64748b' : '#2563eb',
                      background: tag.isFollowing ? '#f1f5f9' : '#ffffff',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '4px',
                      boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)'
                    }}
                  >
                    <span>{tag.isFollowing ? '✓' : '+'}</span>
                    <span>{tag.isFollowing ? 'Đang theo dõi' : 'Theo dõi'}</span>
                  </Button>
                </div>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

     
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '56px', marginBottom: '20px' }}>
        <Pagination 
          current={currentPage} 
          pageSize={pageSize} 
          total={filteredTags.length} 
          onChange={(page) => setCurrentPage(page)}
          showSizeChanger={false}
        />
      </div>

    </div>
  );
};

export default TagsPage;
