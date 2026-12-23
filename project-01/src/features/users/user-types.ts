export interface User {
  id: string;
  username: string;
  full_name: string;
  email: string;
  is_active: boolean;
  is_verified: boolean;
  [key: string]: unknown;
}

export interface CreateUserPayload {
  username: string;
  full_name: string;
  email: string;
  password: string;
}