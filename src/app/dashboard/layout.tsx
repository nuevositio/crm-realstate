import { requireAuthUser } from "@/lib/auth/get-user";
import { LogoutButton } from "@/components/dashboard/logout-button";
import { DashboardSidebar } from "@/components/dashboard/sidebar";

/**
 * Dashboard layout — protects all private routes under /dashboard.
 *
 * Auth flow (two layers):
 * 1. middleware.ts  → checks Supabase session, redirects to /login if missing.
 * 2. This layout    → verifies Prisma User exists and isActive === true.
 *    Handles the edge case where Supabase Auth is valid but the user was
 *    removed or deactivated in the business database.
 */
export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireAuthUser();

  return (
    <div className="flex min-h-screen bg-gray-50">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 shrink-0 border-b bg-white px-6 flex items-center justify-between">
          <span className="text-sm font-medium text-gray-700">
            {user.fullName}
            <span className="ml-2 text-xs font-normal text-gray-400">
              ({user.role === "ADMIN" ? "Administrador" : "Agente"})
            </span>
          </span>
          <LogoutButton />
        </header>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}

