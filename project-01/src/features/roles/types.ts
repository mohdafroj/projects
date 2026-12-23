export interface Role {
  id: string;
  name: string;
  description: string;
  is_active: boolean;
  [key: string]: unknown;
}

export interface CreateRolePayload {
  name: string;
  description: string;
  is_active: boolean;
}

