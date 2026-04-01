import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { type NextRequest, NextResponse } from "next/server";

/**
 * Session refresh + route protection middleware.
 *
 * Responsibilities:
 * 1. Keep Supabase auth tokens fresh on every request (via cookie mutation).
 * 2. Redirect unauthenticated users away from /dashboard/** to /login.
 * 3. Redirect authenticated users away from /login to /dashboard.
 *
 * NOTE: This middleware runs on the Edge Runtime — do NOT import Prisma here.
 * The Prisma-level check (user.isActive, user existence) happens in the
 * dashboard layout via requireAuthUser().
 *
 * NOTE: Always use supabase.auth.getUser() — never getSession() — in middleware.
 * getSession() reads the JWT from the cookie without validating it server-side.
 */
export async function middleware(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(
          cookiesToSet: Array<{
            name: string;
            value: string;
            options: CookieOptions;
          }>
        ) {
          // Mutate the request cookies so subsequent reads in this pipeline
          // see the refreshed values.
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          // Create a fresh response with the updated request and propagate
          // the Set-Cookie headers to the browser.
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname } = request.nextUrl;

  // Protect all dashboard routes
  if (!user && pathname.startsWith("/dashboard")) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  // Prevent authenticated users from hitting the login page
  if (user && pathname === "/login") {
    const url = request.nextUrl.clone();
    url.pathname = "/dashboard";
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}

export const config = {
  // Apply to all routes except static assets, images and favicon
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
