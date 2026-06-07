import { history } from '@umijs/max';
import { App } from 'antd';
import React from 'react';
import Navbar from './components/Navbar';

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
    menuProps: {
      disabledOverflow: true,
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
              if (menuItemProps.path === '/home') {
                history.push('/home?reset=' + Date.now());
              } else {
                history.push(menuItemProps.path);
              }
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

    rightContentRender: () => <Navbar />,

    // Ẩn banner khi đang ở trang tạo bài viết (từ manh-fe-post-interaction) hoặc trang tags
    childrenRender: (children: React.ReactNode) => {
      const shouldHideBanner = 
        ['/post/create', '/chatroom', '/dashboard'].includes(history.location.pathname) ||
        history.location.pathname.startsWith('/tags');

      return (
        <App>
          {!shouldHideBanner && (
            <div style={{ width: '100%', background: '#09081e' }}>
              <img
                src="/banner-mayfest.png"
                alt="Mayfest Banner"
                style={{ display: 'block', width: '100%', objectFit: 'cover' }}
              />
            </div>
          )}
          {children}
        </App>
      );
    },
  };
};