"use server";

import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/db/prisma";
import { loginSchema } from "@/lib/validations/auth";
import { redirect } from "next/navigation";

/**
 * Authenticates the user with Supabase Auth and verifies their Prisma record.
 *
 * Returns { error: string } on failure.
 * Calls redirect("/dashboard") on success — never returns normally.
 *
 * Two-step validation:
 * 1. Supabase Auth validates credentials and sets the session cookie.
 * 2. We verify the User record exists in Prisma and is active.
 *    If not, we sign out immediately to avoid a stale session.
 */
export async function loginAction(input: {
  email: string;
  password: string;
}): Promise<{ error: string }> {
  const parsed = loginSchema.safeParse(input);
  if (!parsed.success) {
    return { error: "Datos inválidos. Verifica email y contraseña." };
  }

  const supabase = await createClient();

  const { data, error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error || !data.user) {
    return { error: "Email o contraseña incorrectos." };
  }

  // Verify internal user record
  const user = await prisma.user.findUnique({
    where: { supabaseId: data.user.id },
  });

  if (!user) {
    await supabase.auth.signOut();
    return { error: "Usuario no encontrado en el sistema." };
  }

  if (!user.isActive) {
    await supabase.auth.signOut();
    return { error: "Tu cuenta está desactivada. Contacta al administrador." };
  }

  redirect("/dashboard");
}

/**
 * Signs the user out from Supabase Auth and redirects to /login.
 * Safe to call from any authenticated context.
 */
export async function logoutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
