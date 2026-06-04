import {
  AppstoreOutlined,
  EditOutlined,
  InfoCircleOutlined,
  LoginOutlined,
} from '@ant-design/icons';
import { history } from '@umijs/max';
import { Badge, Button, Input, Space } from 'antd';
import React from 'react';

export async function getInitialState(): Promise<{ name: string }> {
  return { name: '@umijs/max' };
}

export const layout = () => {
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
          enterButton={true}
          size="large"
        />
        <Space size="middle" align="center">
          <Button
            type="text"
            icon={
              <InfoCircleOutlined style={{ fontSize: 16, color: '#888' }} />
            }
          />
          <Button
            type="text"
            icon={<EditOutlined />}
            onClick={() => history.push('/post/create')}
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
              icon={
                <AppstoreOutlined style={{ fontSize: 18, color: '#888' }} />
              }
            />
          </Badge>
          <Button
            type="text"
            icon={<LoginOutlined />}
            style={{ color: '#5488c7', fontWeight: 500 }}
          >
            Đăng nhập/Đăng ký
          </Button>
        </Space>
      </div>
    ),
    childrenRender: (children: React.ReactNode) => {
      return (
        <>
          {history.location.pathname !== '/post/create' && (
            <div style={{ width: '100%', background: '#09081e' }}>
              <img
                src="/banner-mayfest.png"
                alt="Mayfest Banner"
                style={{ display: 'block', width: '100%', objectFit: 'cover' }}
              />
            </div>
          )}

          {children}
        </>
      );
    },
  };
};
