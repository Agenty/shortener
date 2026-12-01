/** Matches `RoleType` in apps/api/models/auth-user.ts */
export type UserRole = "Owner" | "Admin" | "Staff" | "Custom";

/** Matches `UserStatus` in apps/api/models/auth-user.ts */
export type UserStatus = "active" | "disabled" | "suspended" | "expired";

export interface User {
  user_id: number;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  is_verified?: boolean | number;
  last_login_at?: string | null;
  created_at: string;
  updated_at: string | null;
}

export interface UsersResponse {
  total: number;
  limit: number;
  offset: number;
  returned: number;
  result: User[];
}

export interface UserCreatePayload {
  name: string;
  email: string;
  role: UserRole;
}

export interface UserUpdatePayload {
  name: string;
  role: UserRole;
  status: UserStatus;
}
