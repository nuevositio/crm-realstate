import { getAuthUser } from "./get-user";
import { redirect } from "next/navigation";
import type { UserRole } from "@/types/user";

/**
 * Ensures the current user has one of the allowed roles.
 *
 * - If not authenticated → redirects to /login.
 * - If authenticated but without the required role → redirects to /dashboard.
 *
 * Use in Server Components and Server Actions for role-based access control.
 * The user object returned is reused from getAuthUser() to avoid a duplicate
 * Prisma query when you need both the auth check and the user data.
 */
export async function requireRole(
  allowedRoles: UserRole | UserRole[]
): Promise<void> {
  const user = await getAuthUser();

  if (!user) redirect("/login");

  const roles = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];

  if (!roles.includes(user.role)) {
    // Authenticated but insufficient role — send to dashboard home.
    // A proper 403 page can be added in a later stage.
    redirect("/dashboard");
  }
}
