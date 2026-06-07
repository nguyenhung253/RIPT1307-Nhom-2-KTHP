import { useState, useEffect } from 'react';
import { message } from 'antd';
import { history } from '@umijs/max';

import {
  loginApi,
  registerApi,
  forgotPasswordApi,
  getMeApi,
  updateProfileApi,
  changePasswordApi,
  verifyEmailApi,
  resendVerificationApi,
  resetPasswordApi,
} from '@/services/auth';

export default function useAuthModel() {
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<any>(null);

  const fetchCurrentUser = async () => {
    const token = localStorage.getItem('token');
    if (!token || token === 'undefined') return;
    try {
      const res = await getMeApi();
      const currentUser = res.user || null;
      setUser(currentUser);
      if (currentUser) {
        localStorage.setItem('user', JSON.stringify(currentUser));
      }
    } catch (err) {
      console.error('Fetch current user failed:', err);
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setUser(null);
    }
  };

  useEffect(() => {
    fetchCurrentUser();
  }, []);

  // =====================
  // LOGIN
  // =====================
  const login = async (data: Auth.LoginPayload): Promise<Auth.AuthResponse | false> => {
    setLoading(true);
    try {
      const res = await loginApi(data);

      // lưu token (Backend trả về accessToken)
      const token = (res as any).accessToken || res.token;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(res.user || null));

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
    data: Auth.RegisterPayload,
  ): Promise<Auth.AuthResponse | false> => {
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
    data: Auth.ForgotPasswordPayload,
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
  // UPDATE PROFILE
  // =====================
  const updateProfile = async (
    data: Auth.UpdateProfilePayload,
  ): Promise<boolean> => {
    setLoading(true);
    try {
      const res = await updateProfileApi(data);
      const updatedUser = res.user || res;
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      message.success('Cập nhật hồ sơ thành công');
      return true;
    } catch (err) {
      message.error('Cập nhật hồ sơ thất bại');
      return false;
    } finally {
      setLoading(false);
    }
  };

  // =====================
  // CHANGE PASSWORD
  // =====================
  const changePassword = async (
    data: Auth.ChangePasswordPayload,
  ): Promise<boolean> => {
    setLoading(true);
    try {
      await changePasswordApi(data);
      message.success('Thay đổi mật khẩu thành công');
      return true;
    } catch (err) {
      message.error('Thay đổi mật khẩu thất bại');
      return false;
    } finally {
      setLoading(false);
    }
  };

  // =====================
  // EMAIL VERIFICATION
  // =====================
  const verifyEmail = async (token: string): Promise<boolean> => {
    setLoading(true);
    try {
      await verifyEmailApi(token);
      message.success('Xác thực email thành công!');
      await fetchCurrentUser();
      return true;
    } catch (err: any) {
      message.error(err?.response?.data?.message || 'Xác thực email thất bại');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const resendVerification = async (email: string): Promise<boolean> => {
    setLoading(true);
    try {
      await resendVerificationApi(email);
      message.success('Đã gửi lại mã xác thực vào email của bạn!');
      return true;
    } catch (err: any) {
      message.error(err?.response?.data?.message || 'Gửi lại mã xác thực thất bại');
      return false;
    } finally {
      setLoading(false);
    }
  };

  // =====================
  // LOGOUT
  // =====================
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    message.success('Đăng xuất thành công');
    history.push('/login');
  };

  // =====================
  // RESET PASSWORD
  // =====================
  const resetPassword = async (token: string, newPassword: string): Promise<boolean> => {
    setLoading(true);
    try {
      await resetPasswordApi(token, newPassword);
      message.success('Đặt lại mật khẩu thành công!');
      return true;
    } catch (err: any) {
      message.error(err?.response?.data?.message || 'Đặt lại mật khẩu thất bại');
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
    updateProfile,
    changePassword,
    verifyEmail,
    resendVerification,
    logout,
    resetPassword,
    fetchCurrentUser,
  };
}
