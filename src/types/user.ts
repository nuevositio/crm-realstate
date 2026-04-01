export type UserRole = "ADMIN" | "AGENT";

export interface User {
  id: string;
  supabaseId: string;
  email: string;
  fullName: string;
  role: UserRole;
  avatarUrl: string | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export type UserSummary = Pick<User, "id" | "fullName" | "email" | "role" | "avatarUrl">;
