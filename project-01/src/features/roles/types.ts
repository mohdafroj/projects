export interface Role {
  id: string;
  name: string;
  description: string;
  is_active: boolean;
  [key: string]: unknown;
}

export interface CreatePayload {
  name: string;
  description: string;
  is_active: boolean;
}

