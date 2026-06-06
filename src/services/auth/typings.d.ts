declare namespace Auth {
  export interface LoginPayload {
    email: string;
    password: string;
    remember?: boolean;
  }

  export interface RegisterPayload {
    name: string;
    email: string;
    password: string;
    confirmPassword?: string;
  }

  export interface ForgotPasswordPayload {
    email: string;
  }

  export interface AuthResponse {
    token: string;
    user?: {
      id: string;
      name: string;
      email: string;
    };
  }

  export interface User {
    id: string;
    name: string;
    email: string;
    avatarUrl?: string;
    role?: string;
    createdAt?: string;
  }

  export interface UpdateProfilePayload {
    fullName: string;
    avatarUrl?: string;
  }

  export interface ChangePasswordPayload {
    currentPassword?: string;
    newPassword?: string;
  }
}
