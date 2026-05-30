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
      name: 'Hỏi Đáp',
      path: '/qa',
      component: './Home',
    },
    {
      name: 'Thảo Luận',
      path: '/discussion',
      component: './Home',
    },
    {
      name: 'Tạo bài viết',
      path: '/post/create',
      component: './CreatePost',
    },
    {
      path: '/post/:id',
      component: './PostDetail',
    },
  ],
  npmClient: 'pnpm',
});
