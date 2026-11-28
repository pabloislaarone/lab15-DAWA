export type Role = 'ADMIN' | 'CUSTOMER';

export interface SessionUser {
  id: number;
  nombre: string;
  email: string;
  role: Role;
}

export interface AuthResponse {
  token: string;
  user: SessionUser;
}

export interface FormState {
  error?: string;
}
