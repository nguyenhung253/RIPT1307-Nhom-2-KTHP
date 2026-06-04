import { defineConfig } from '@umijs/max';

export default defineConfig({
  antd: {},
  access: {},
  model: {},
  initialState: {},
  request: {},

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
    },

    {
      path: '/post/:id',
      component: './PostDetail',
    },

    // TODO: thêm lại khi các page bên dưới được tạo
    // { path: '/chatroom',         component: './ChatRoom' },
    // { path: '/login',            component: './Auth/Login',    layout: false },
    // { path: '/auth/register',    component: './Auth/Register', layout: false },
    // { path: '/auth/forgot',      component: './Auth/Forgot',   layout: false },
    // { path: '/profile',          component: './Profile' },
  ],

  npmClient: 'pnpm',
});
