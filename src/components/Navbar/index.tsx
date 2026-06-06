import {
  BellOutlined,
  EditOutlined,
  InfoCircleOutlined,
  LoginOutlined,
  MessageOutlined,
} from '@ant-design/icons';
import { history } from '@umijs/max';
import { Badge, Button, Dropdown, Input, Space, Tooltip } from 'antd';
import React from 'react';
import { createPortal } from 'react-dom';

const notificationItems = [
  {
    key: '1',
    label: (
      <div style={{ padding: 10 }}>
        <div style={{ fontWeight: 600, marginBlockEnd: 6 }}>
          3 thông báo mới
        </div>
        <div style={{ color: '#595959', fontSize: 13 }}>
          Xem nhanh trạng thái bài viết và bình luận.
        </div>
      </div>
    ),
  },
  {
    key: '2',
    label: 'Bài viết mới đã được duyệt',
  },
  {
    key: '3',
    label: 'Có 12 người theo dõi bạn',
  },
];

const Navbar: React.FC = () => {
  const isLogin = false;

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
          style={{ width: 360, marginRight: 24 }}
          enterButton
          size="large"
        />

        <Space size="middle" align="center">
          <Button
            type="text"
            icon={<InfoCircleOutlined style={{ fontSize: 16, color: '#888' }} />}
          />

          <Tooltip title="Viết bài">
            <Button
              type="text"
              icon={<EditOutlined style={{ fontSize: 16, color: '#888' }} />}
              onClick={() => history.push('/post/create')}
            />
          </Tooltip>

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

          <Dropdown
            menu={{ items: notificationItems }}
            trigger={['click']}
            placement="bottomRight"
          >
            <Badge count={3} size="small" offset={[-5, 5]} color="#f5222d">
              <Button
                type="text"
                icon={<BellOutlined style={{ fontSize: 18, color: '#888' }} />}
              />
            </Badge>
          </Dropdown>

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
            <Space size="middle">
              <Button
                type="text"
                style={{ fontWeight: 500 }}
                onClick={() => history.push('/profile')}
              >
                Profile
              </Button>
              <Button danger onClick={() => window.location.reload()}>
                Logout
              </Button>
            </Space>
          )}
        </Space>
      </div>

      {/* FLOATING CHAT BUTTON (FIX TRIỆT ĐỂ BẰNG PORTAL) */}
      {createPortal(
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
        document.body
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
