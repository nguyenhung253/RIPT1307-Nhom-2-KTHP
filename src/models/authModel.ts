import { useState } from 'react';
import { message } from 'antd';

import {
  loginApi,
  registerApi,
  forgotPasswordApi,
} from '@/services/authService';

import {
  LoginPayload,
  RegisterPayload,
  ForgotPasswordPayload,
  AuthResponse,
} from '@/types/auth';

export function useAuthModel() {
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<any>(null);

  // =====================
  // LOGIN
  // =====================
  const login = async (data: LoginPayload): Promise<AuthResponse | false> => {
    setLoading(true);
    try {
      const res = await loginApi(data);

      // lưu token
      localStorage.setItem('token', res.token);

      setUser(res.user || null);

      message.success('Đăng nhập thành công');
      return res;
    } catch (err) {
      message.error('Đăng nhập thất bại');
      return false;
    } finally {
      setLoading(false);
    }
  };

  // =====================
  // REGISTER
  // =====================
  const register = async (
    data: RegisterPayload,
  ): Promise<AuthResponse | false> => {
    setLoading(true);
    try {
      const res = await registerApi(data);

      message.success('Đăng ký thành công');
      return res;
    } catch (err) {
      message.error('Đăng ký thất bại');
      return false;
    } finally {
      setLoading(false);
    }
  };

  // =====================
  // FORGOT PASSWORD
  // =====================
  const forgotPassword = async (
    data: ForgotPasswordPayload,
  ): Promise<boolean> => {
    setLoading(true);
    try {
      await forgotPasswordApi(data);

      message.success('Đã gửi email khôi phục mật khẩu');
      return true;
    } catch (err) {
      message.error('Gửi yêu cầu thất bại');
      return false;
    } finally {
      setLoading(false);
    }
  };

  // =====================
  // RETURN
  // =====================
  return {
    loading,
    user,
    login,
    register,
    forgotPassword,
  };
}