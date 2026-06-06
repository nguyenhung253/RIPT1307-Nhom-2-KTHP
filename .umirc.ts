import { defineConfig } from '@umijs/max';

export default defineConfig({
  antd: {
    appConfig: {},
  },
  access: {},
  model: {},
  initialState: {},
  request: {},
  favicons: ['/qstack-logo.svg'],
  define: {
    'process.env.QSTACK_API_URL': process.env['API-URL'] || 'https://api.qstackdev.tech',
    'process.env.QSTACK_API_KEY': process.env['x-api-key'] || '78a14e6bae1a8844690c2c7823662b2e56690c5266e2029993a889808f95fe65',
  },

  layout: {
    title: 'QStack',
  },

  routes: [
    {
      path: '/',
      redirect: '/home',
    },

    {
      name: 'Bài Viết',
      path: '/home',
      component: './Home',
    },

    {
      name: 'Dashboard',
      path: '/dashboard',
      component: './Dashboard',
      hideInMenu: true,
    },

    {
      name: 'Hỏi Đáp',
      path: '/qa',
      component: './Home', // TODO: ./QA
    },

    {
      name: 'Thảo Luận',
      path: '/discussion',
      component: './Home', // TODO: ./Discussion
    },

    {
      name: 'Tags',
      path: '/tags',
      component: './Tags',
      hideInMenu: true,
    },

    {
      path: '/chatroom',
      component: './ChatRoom',
    },

    {
      name: 'Viết bài',
      path: '/post/create',
      component: './CreatePost',
      hideInMenu: true,
    },
    {
      path: '/post/:id',
      component: './PostDetail',
    },

    {
      name: 'Đăng Nhập',
      path: '/login',
      component: './Auth/Login',
      layout: false,
    },

    {
      name: 'Đăng Ký',
      path: '/auth/register',
      component: './Auth/Register',
      layout: false,
    },

    {
      name: 'Quên Mật Khẩu',
      path: '/auth/forgot',
      component: './Auth/Forgot',
      layout: false,
    },

    {
      path: '/profile',
      component: './Profile',
    },
  ],

  npmClient: 'pnpm',
});
