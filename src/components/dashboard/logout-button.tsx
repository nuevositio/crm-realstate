"use client";

import { useTransition } from "react";
import { logoutAction } from "@/app/login/actions";
import { Button } from "@/components/ui/button";

/**
 * Logout button for the dashboard top bar.
 * Calls the logoutAction Server Action and redirects to /login.
 */
export function LogoutButton() {
  const [isPending, startTransition] = useTransition();

  const handleLogout = () => {
    startTransition(async () => {
      await logoutAction();
    });
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleLogout}
      isLoading={isPending}
      disabled={isPending}
    >
      Cerrar sesión
    </Button>
  );
}
