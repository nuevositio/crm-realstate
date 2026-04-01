/**
 * Seed script — creates initial users in both Supabase Auth and Prisma.
 *
 * IMPORTANT — Two-part user creation:
 *
 * 1. Supabase Auth users (via Admin API):
 *    Created using supabase.auth.admin.createUser().
 *    Requires SUPABASE_SERVICE_ROLE_KEY (never expose to the browser).
 *    The resulting UUID becomes the supabaseId in our Prisma User table.
 *
 * 2. Prisma User records:
 *    Created with upsert (safe to re-run).
 *    Linked to Supabase Auth via the supabaseId field.
 *
 * Run with: npm run db:seed
 * Requires .env with DATABASE_URL, NEXT_PUBLIC_SUPABASE_URL and
 * SUPABASE_SERVICE_ROLE_KEY filled in.
 */

import "dotenv/config";
import { createClient } from "@supabase/supabase-js";
import { PrismaClient } from "../src/generated/prisma/client";

const prisma = new PrismaClient();

// Service role client — bypasses RLS, only used server-side.
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  }
);

interface SeedUser {
  email: string;
  password: string;
  fullName: string;
  role: "ADMIN" | "AGENT";
}

const seedUsers: SeedUser[] = [
  {
    email: "admin@inmobiliaria.com",
    password: "Admin1234!",
    fullName: "Administrador",
    role: "ADMIN",
  },
  {
    email: "agente@inmobiliaria.com",
    password: "Agent1234!",
    fullName: "Agente Demo",
    role: "AGENT",
  },
];

/**
 * Creates a Supabase Auth user or returns their existing ID if already registered.
 * email_confirm: true skips the verification email, useful for seeding.
 */
async function getOrCreateAuthUser(user: SeedUser): Promise<string> {
  const { data, error } = await supabaseAdmin.auth.admin.createUser({
    email: user.email,
    password: user.password,
    email_confirm: true,
  });

  if (data?.user?.id) return data.user.id;

  if (error) {
    // User already exists — find them in the Auth admin list
    const { data: list, error: listError } =
      await supabaseAdmin.auth.admin.listUsers();

    if (listError) {
      throw new Error(`listUsers failed: ${listError.message}`);
    }

    const existing = list?.users.find((u) => u.email === user.email);
    if (existing?.id) return existing.id;

    throw new Error(
      `Cannot create or find auth user for ${user.email}: ${error.message}`
    );
  }

  throw new Error(`No ID returned for auth user ${user.email}`);
}

async function main() {
  console.log("🌱 Starting database seed...\n");

  for (const userData of seedUsers) {
    try {
      const supabaseId = await getOrCreateAuthUser(userData);

      await prisma.user.upsert({
        where: { email: userData.email },
        update: {
          supabaseId,
          fullName: userData.fullName,
          role: userData.role,
          isActive: true,
        },
        create: {
          supabaseId,
          email: userData.email,
          fullName: userData.fullName,
          role: userData.role,
          isActive: true,
        },
      });

      console.log(
        `  ✓ ${userData.role.padEnd(6)}  ${userData.email}  (${supabaseId})`
      );
    } catch (e) {
      console.error(`  ✗ Failed for ${userData.email}:`, e);
    }
  }

  console.log("\n✅ Seed completed");
  console.log("\nCredentials para pruebas:");
  console.log("  Admin:  admin@inmobiliaria.com  /  Admin1234!");
  console.log("  Agente: agente@inmobiliaria.com  /  Agent1234!");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
