import {
  AppstoreOutlined,
  InfoCircleOutlined,
  LoginOutlined,
  MessageOutlined,
} from '@ant-design/icons';
import { history } from '@umijs/max';
import { Badge, Button, Input, Space, Tooltip } from 'antd';
import React from 'react';

export async function getInitialState(): Promise<{ name: string }> {
  return { name: '@umijs/max' };
}

export const layout = () => {
  const isLogin = false;

  return {
    logo: 'https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg',
    title: 'QStack',
    layout: 'top',
    contentWidth: 'Fluid',
    contentStyle: { padding: 0, margin: 0 },
    fixedHeader: true,
    navTheme: 'light',
    colorPrimary: '#5488c7',

    token: {
      header: {
        heightLayoutHeader: 64,
      },
      bgLayout: '#ffffff',
      pageContainer: {
        colorBgPageContainer: '#ffffff',
      },
    },

    menu: {
      locale: false,
    },

    menuItemRender: (menuItemProps: any, defaultDom: React.ReactNode) => {
      const currentPath = history.location.pathname;
      const isActive =
        currentPath === menuItemProps.path ||
        (menuItemProps.path === '/home' && currentPath === '/');

      return (
        <span
          onClick={() => {
            if (menuItemProps.path) {
              history.push(menuItemProps.path);
            }
          }}
          style={{
            fontWeight: isActive ? 600 : 400,
            color: isActive ? '#5488c7' : 'inherit',
            cursor: 'pointer',
          }}
        >
          {defaultDom}
        </span>
      );
    },

    rightContentRender: () => (
      <div style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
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

          <Badge count="new" size="small" offset={[-5, 5]} color="#f5222d">
            <Button
              type="text"
              icon={<AppstoreOutlined style={{ fontSize: 18, color: '#888' }} />}
            />
          </Badge>

          {!isLogin ? (
            <Button
              type="primary"
              icon={<LoginOutlined />}
              style={{
                background: '#5488c7',
                borderColor: '#5488c7',
                borderRadius: 8,
                fontWeight: 500,
              }}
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
    ),

    childrenRender: (children: React.ReactNode) => {
      return (
        <>
          <div style={{ width: '100%', background: '#09081e' }}>
            <img
              src="/banner-mayfest.png"
              alt="Mayfest Banner"
              style={{ display: 'block', width: '100%', objectFit: 'cover' }}
            />
          </div>

          {children}

          {/* FLOATING CHAT BUTTON (UI XỊN) */}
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
                zIndex: 9999,

                background: 'linear-gradient(135deg, #5488c7, #6aa9ff)',
                border: 'none',
                boxShadow: '0 10px 25px rgba(84,136,199,0.35)',

                transition: 'all 0.25s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              className="chat-fab"
            />

          </Tooltip>

          {/* hover effect inline */}
          <style>{`
            .chat-fab:hover {
              transform: scale(1.12);
              box-shadow: 0 14px 35px rgba(84,136,199,0.5) !important;
            }
          `}</style>
        </>
      );
    },
  };
};