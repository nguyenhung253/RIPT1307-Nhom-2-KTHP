
// =====================
// LOGIN
// =====================
export interface LoginPayload {
  email: string;
  password: string;
  remember?: boolean;
}

// =====================
// REGISTER
// =====================
export interface RegisterPayload {
  fullName: string;
  email: string;
  password: string;
  confirmPassword?: string;
}

// =====================
// FORGOT PASSWORD
// =====================
export interface ForgotPasswordPayload {
  email: string;
}

// =====================
// RESPONSE CHUNG AUTH
// =====================
export interface AuthResponse {
  token: string;
  user?: {
    id: string;
    name: string;
    email: string;
  };
}

// =====================
// USER (nếu dùng global sau này)
// =====================
export interface User {
  id: string;
  name: string;
  email: string;
}