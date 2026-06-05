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