import request from './request';
import {
  LoginPayload,
  RegisterPayload,
  ForgotPasswordPayload,
  AuthResponse,
} from '@/types/auth';

// =====================
// LOGIN
// =====================
export const loginApi = async (
  data: LoginPayload,
): Promise<AuthResponse> => {
  return request.post('/auth/login', data);
};

// =====================
// REGISTER
// =====================
export const registerApi = async (
  data: RegisterPayload,
): Promise<AuthResponse> => {
  return request.post('/auth/register', data);
};

// =====================
// FORGOT PASSWORD
// =====================
export const forgotPasswordApi = async (
  data: ForgotPasswordPayload,
): Promise<void> => {
  return request.post('/auth/forgot-password', data);
};

// =====================
// REFRESH
// =====================
export const refreshApi = async (refreshToken: string) => {
  return request.post('/auth/refresh', { refreshToken });
};

// =====================
// LOGOUT
// =====================
export const logoutApi = async (refreshToken: string) => {
  return request.post('/auth/logout', { refreshToken });
};

// =====================
// ME
// =====================
export const meApi = async () => {
  return request.get('/auth/me');
};

// =====================
// VERIFY / RESEND / RESET
// =====================
export const verifyEmailApi = async (token: string) => {
  return request.post('/auth/verify-email', { token });
};

export const resendVerificationApi = async (email: string) => {
  return request.post('/auth/resend-verification', { email });
};

export const resetPasswordApi = async (token: string, newPassword: string) => {
  return request.post('/auth/reset-password', { token, newPassword });
};