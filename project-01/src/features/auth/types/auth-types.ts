export interface User {
  id: string;
  full_name: string;
  email: string;
  roles?: string[];
  permissions?: string[]
  // Additional dynamic properties
  [key: string]: unknown;
}
