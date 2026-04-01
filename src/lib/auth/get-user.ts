import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/db/prisma";
import { redirect } from "next/navigation";
import type { User } from "@/types/user";

/**
 * Returns the authenticated Supabase session user AND its Prisma profile.
 * Returns null if the user is not authenticated or has no matching profile.
 *
 * Use this in Server Components and Server Actions that require
 * an authenticated context.
 */
export async function getAuthUser(): Promise<User | null> {
  const supabase = await createClient();

  const {
    data: { user: supabaseUser },
    error,
  } = await supabase.auth.getUser();

  if (error || !supabaseUser) return null;

  const user = await prisma.user.findUnique({
    where: { supabaseId: supabaseUser.id },
  });

  if (!user || !user.isActive) return null;

  return {
    id: user.id,
    supabaseId: user.supabaseId,
    email: user.email,
    fullName: user.fullName,
    role: user.role as User["role"],
    avatarUrl: user.avatarUrl,
    isActive: user.isActive,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

/**
 * Returns the authenticated user or throws a redirect to /login.
 * Use this in protected Server Components when you need to guarantee
 * that the user is logged in.
 */
export async function requireAuthUser(): Promise<User> {
  const user = await getAuthUser();
  if (!user) redirect("/login");
  return user;
}
