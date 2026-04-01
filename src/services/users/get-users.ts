import { prisma } from "@/lib/db/prisma";
import type { UserSummary } from "@/types/user";

/**
 * Returns all active users (agents and admins) for assignment dropdowns.
 */
export async function getUsers(): Promise<UserSummary[]> {
  const rows = await prisma.user.findMany({
    where: { isActive: true },
    orderBy: { fullName: "asc" },
    select: {
      id: true,
      fullName: true,
      email: true,
      role: true,
      avatarUrl: true,
    },
  });

  return rows.map((r) => ({
    id: r.id,
    fullName: r.fullName,
    email: r.email,
    role: r.role as UserSummary["role"],
    avatarUrl: r.avatarUrl,
  }));
}
