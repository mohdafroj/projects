export interface Project {
  id: string;
  name: string;
  code: string;
  description: string;
  is_active: boolean;
  [key: string]: unknown;
}

export interface CreatePayload {
  name: string;
  code: string;
  description: string;
  is_active: boolean;
}

