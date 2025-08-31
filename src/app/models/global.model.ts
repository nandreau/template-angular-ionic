export interface User extends WithTimestamps {
  id: number;
  firstname: string;
  name: string;
  email: string;
  roles: Role[];
  job: string[];
  avatar?: string;
  password?: string;
}

export interface Role {
  id: number;
  name: string;
}

export enum RoleEnum {
  ROLE_CLIENT = 'ROLE_CLIENT',
  ROLE_ARTISAN = 'ROLE_ARTISAN',
  ROLE_MODERATOR = 'ROLE_MODERATOR',
  ROLE_ADMIN = 'ROLE_ADMIN',
}

export interface WithTimestamps {
  createdAt?: string;
  updatedAt?: string;
}

export interface AuthResponse {
  accessToken: string;
}

export interface ApiResponse {
  message: string;
  data: any;
}

export type FieldType =
  | 'text'
  | 'number'
  | 'time'
  | 'email'
  | 'password'
  | 'multiselect'
  | 'chips'
  | 'date'
  | 'select';

export interface FormField<T = any> {
  key: keyof T;
  label: string;
  type: FieldType;
  options?: any[];
  optionValue?: string;
  optionLabel?: string;
  placeholder?: string;
  min?: number;
  max?: number;
}
