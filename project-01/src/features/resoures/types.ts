export interface Role {
  id: string;
  title: string;
  name: string;
  code: string;
  description: string;
  is_active: boolean;
  [key: string]: unknown;
}

export interface CreateRolePayload {
  title: string;
  name: string;
  code: string;
  description: string;
  is_active: boolean;
}

