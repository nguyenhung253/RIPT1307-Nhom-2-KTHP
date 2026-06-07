import request from '../request';

// =====================
// LOGIN
// =====================
export const loginApi = async (
  data: Auth.LoginPayload,
): Promise<Auth.AuthResponse> => {
  return request.post('/auth/login', data);
};

// =====================
// REGISTER
// =====================
export const registerApi = async (
  data: Auth.RegisterPayload,
): Promise<Auth.AuthResponse> => {
  return request.post('/auth/register', {
    email: data.email,
    password: data.password,
    fullName: data.name,
  });
};

// =====================
// FORGOT PASSWORD
// =====================
export const forgotPasswordApi = async (
  data: Auth.ForgotPasswordPayload,
): Promise<void> => {
  return request.post('/auth/forgot-password', data);
};

// =====================
// GET CURRENT USER PROFILE
// =====================
export const getMeApi = async (): Promise<any> => {
  return request.get('/auth/me');
};

// =====================
// UPDATE CURRENT USER PROFILE
// =====================
export const updateProfileApi = async (
  data: Auth.UpdateProfilePayload,
): Promise<any> => {
  return request.patch('/users/me', data);
};

// =====================
// CHANGE PASSWORD
// =====================
export const changePasswordApi = async (
  data: Auth.ChangePasswordPayload,
): Promise<any> => {
  return request.patch('/users/me/password', data);
};

// =====================
// VERIFY EMAIL
// =====================
export const verifyEmailApi = async (token: string): Promise<void> => {
  return request.post('/auth/verify-email', { token });
};

// =====================
// RESEND VERIFICATION
// =====================
export const resendVerificationApi = async (email: string): Promise<void> => {
  return request.post('/auth/resend-verification', { email });
};

// =====================
// RESET PASSWORD
// =====================
export const resetPasswordApi = async (token: string, newPassword: string): Promise<void> => {
  return request.post('/auth/reset-password', { token, newPassword });
};

export type LoginPayload = Auth.LoginPayload;
export type RegisterPayload = Auth.RegisterPayload;
export type ForgotPasswordPayload = Auth.ForgotPasswordPayload;
export type AuthResponse = Auth.AuthResponse;
export type User = Auth.User;

