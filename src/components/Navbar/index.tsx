import {
  BellOutlined,
  EditOutlined,
  InfoCircleOutlined,
  LoginOutlined,
  MessageOutlined,
  AppstoreOutlined,
} from '@ant-design/icons';
import { history, useModel } from '@umijs/max';
import { Badge, Button, Dropdown, Input, Space, Tooltip, Avatar } from 'antd';
import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';

const Navbar: React.FC = () => {
  const { user, logout } = useModel('auth.auth');
  const { searchQuery, setSearchQuery, selectedTag, loadPosts } = useModel('post.post');
  const [searchValue, setSearchValue] = useState(searchQuery);

  useEffect(() => {
    setSearchValue(searchQuery);
  }, [searchQuery]);
  const {
    notifications,
    unreadCount,
    markAllAsRead,
    markAsRead,
  } = useModel('notification.notification');

  const isLogin = !!user;
  const canCreatePost =
    user && (user.emailVerified === true || user.emailVerifiedAt);
  const canAccessChat =
    user && (user.emailVerified === true || user.emailVerifiedAt);

  const dynamicNotificationItems = [
    {
      key: 'header',
      label: (
        <div style={{ padding: '8px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', minWidth: 280 }}>
          <span style={{ fontWeight: 600, fontSize: 14 }}>
            Thông báo ({unreadCount})
          </span>
          {unreadCount > 0 && (
            <Button
              type="link"
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                markAllAsRead();
              }}
              style={{ padding: 0, fontSize: 12 }}
            >
              Đọc tất cả
            </Button>
          )}
        </div>
      ),
    },
    {
      type: 'divider',
    },
    ...(notifications.length === 0
      ? [
          {
            key: 'empty',
            label: (
              <div style={{ padding: '16px 12px', textAlign: 'center', color: '#bfbfbf', fontSize: 13 }}>
                Không có thông báo nào
              </div>
            ),
          },
        ]
      : notifications.map((n) => ({
          key: n.id,
          label: (
            <div
              onClick={() => {
                if (!n.isRead) {
                  markAsRead(n.id);
                }
              }}
              style={{
                padding: '8px 12px',
                backgroundColor: n.isRead ? 'transparent' : 'rgba(84, 136, 199, 0.06)',
                borderRadius: 4,
                transition: 'background-color 0.3s',
              }}
            >
              <div style={{ fontWeight: n.isRead ? 400 : 600, fontSize: 13, color: '#1f1f1f' }}>
                {n.title}
              </div>
              <div style={{ fontSize: 12, color: '#595959', marginTop: 2 }}>
                {n.message}
              </div>
              <div style={{ fontSize: 10, color: '#8c8c8c', marginTop: 4 }}>
                {new Date(n.createdAt).toLocaleDateString('vi-VN', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </div>
            </div>
          ),
        }))),
  ];

  const userMenuItems = [
    {
      key: 'user-info',
      label: (
        <div style={{ padding: '8px 12px', minWidth: 180 }}>
          <div style={{ fontWeight: 600, color: '#1f1f1f', fontSize: 14 }}>
            {user?.fullName || 'User'}
          </div>
          <div style={{ color: '#8c8c8c', fontSize: 12 }}>
            {user?.email || ''}
          </div>
        </div>
      ),
      disabled: true,
    },
    {
      type: 'divider',
    },
    {
      key: 'profile',
      label: 'Hồ sơ cá nhân',
      onClick: () => history.push('/profile'),
    },
    ...(user?.role === 'ADMIN'
      ? [
          {
            key: 'dashboard',
            label: 'Trang quản trị (Admin)',
            onClick: () => history.push('/dashboard'),
          },
        ]
      : []),
    {
      type: 'divider',
    },
    {
      key: 'logout',
      label: <span style={{ color: '#ff4d4f' }}>Đăng xuất</span>,
      onClick: logout,
    },
  ];

  return (
    <>
      {/* NAVBAR */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          height: '100%',
        }}
      >
        <Input.Search
          placeholder="Tìm kiếm trên QStack..."
          style={{ width: 360, marginRight: 52 }}
          enterButton
          size="large"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          onSearch={(value) => {
            loadPosts({ search: value, tag: selectedTag });
            if (window.location.pathname !== '/') {
              history.push('/');
            }
          }}
        />

        <Space size="small" align="center">
          <Button
            type="text"
            icon={
              <InfoCircleOutlined style={{ fontSize: 16, color: '#888' }} />
            }
          />

          {isLogin && (
            <Dropdown
              menu={{ items: dynamicNotificationItems }}
              trigger={['click']}
              placement="bottomRight"
              overlayStyle={{ maxHeight: 400, overflowY: 'auto' }}
            >
              <Badge count={unreadCount} size="small" offset={[-5, 5]} color="#f5222d">
                <Button
                  type="text"
                  icon={<BellOutlined style={{ fontSize: 18, color: '#888' }} />}
                />
              </Badge>
            </Dropdown>
          )}

          {canCreatePost && (
            <Tooltip title="Viết bài">
              <Button
                type="text"
                icon={<EditOutlined style={{ fontSize: 16, color: '#888' }} />}
                onClick={() => history.push('/post/create')}
              />
            </Tooltip>
          )}

          <Space size="small" style={{ cursor: 'pointer' }}>
            <img
              src="https://flagcdn.com/w20/vn.png"
              alt="VN"
              style={{ width: 20, height: 15 }}
            />
            <span style={{ fontWeight: 600, color: '#666', fontSize: 13 }}>
              VI
            </span>
          </Space>

          <Button
            type="text"
            icon={
              <AppstoreOutlined style={{ fontSize: 16, color: '#888' }} />
            }
          />

          {!isLogin ? (
            <Button
              type="text"
              icon={<LoginOutlined style={{ color: '#5488c7' }} />}
              style={{ color: '#5488c7', fontWeight: 500 }}
              onClick={() => history.push('/login')}
            >
              Đăng nhập / Đăng ký
            </Button>
          ) : (
            <Dropdown
              menu={{ items: userMenuItems }}
              trigger={['click']}
              placement="bottomRight"
            >
              <Space style={{ cursor: 'pointer' }}>
                {user?.avatarUrl ? (
                  <Avatar
                    size={36}
                    src={user.avatarUrl}
                    style={{
                      border: '1px solid #e8e8e8',
                    }}
                  />
                ) : (
                  <Avatar
                    size={36}
                    style={{
                      backgroundColor: '#1677ff',
                      color: '#fff',
                      fontWeight: 600,
                    }}
                  >
                    {user?.fullName?.charAt(0).toUpperCase() || 'U'}
                  </Avatar>
                )}
              </Space>
            </Dropdown>
          )}
        </Space>
      </div>

      {/* FLOATING CHAT BUTTON (CHỈ HIỂN THỊ KHI ĐÃ LOGIN VÀ VERIFY EMAIL) */}
      {canAccessChat &&
        createPortal(
          <Tooltip title="Chat Room">
            <Button
              type="primary"
              shape="circle"
              icon={<MessageOutlined style={{ fontSize: 20 }} />}
              onClick={() => history.push('/chatroom')}
              style={{
                position: 'fixed',
                right: 28,
                bottom: 28,
                width: 58,
                height: 58,
                zIndex: 999999,
                background: 'linear-gradient(135deg, #5488c7, #6aa9ff)',
                border: 'none',
                boxShadow: '0 10px 25px rgba(84,136,199,0.35)',
              }}
              className="qstack-chat-room-button"
            />
          </Tooltip>,
          document.body,
        )}

      {/* hover effect */}
      <style>{`
        .qstack-chat-room-button:hover {
          transform: scale(1.12);
          box-shadow: 0 14px 35px rgba(84,136,199,0.5) !important;
          transition: all 0.25s ease;
        }
      `}</style>
    </>
  );
};

export default Navbar;
