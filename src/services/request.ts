import axios from 'axios';
import type { InternalAxiosRequestConfig } from 'axios';

const BASE_URL =
  (process.env.QSTACK_API_URL as string) ||
  (process.env.REACT_APP_API_URL as string) ||
  'http://localhost:3000';

const API_KEY =
  (process.env.QSTACK_API_KEY as string) ||
  (process.env.REACT_APP_API_KEY as string) ||
  '78a14e6bae1a8844690c2c7823662b2e56690c5266e2029993a889808f95fe65';

const request = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

request.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token =
      localStorage.getItem('token');

    config.headers =
      config.headers ?? {};

    config.headers['x-api-key'] = API_KEY;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
);

request.interceptors.response.use(
  (response) => {
    if (response.data && typeof response.data === 'object') {
      if (response.data.success) {
        return response.data.data;
      }
    }
    return response.data;
  },
  (error) => {
    const message = error.response?.data?.message || error.message || 'Yêu cầu thất bại';
    const err = new Error(message) as any;
    if (error.response) {
      err.response = error.response;
    }
    return Promise.reject(err);
  },
);

export default request;