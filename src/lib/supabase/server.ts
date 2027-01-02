import "server-only";
import { type CookieOptions, createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { cookieOptions } from "./cookie-options";

type CookieToSet = { name: string; options: CookieOptions; value: string };

const withoutSession = { auth: { autoRefreshToken: false, persistSession: false } };

/** Reads what any visitor may read. It ignores who is signed in, so pages using it can be cached. */
export function createPublicClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    withoutSession,
  );
}

/** Acts as the signed-in user, so the database policies decide what it can do. */
export async function createSessionClient() {
  const cookieStore = await cookies();

  return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookieOptions,
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet: CookieToSet[]) {
        try {
          cookiesToSet.forEach(({ name, options, value }) => cookieStore.set(name, value, options));
        } catch {
          // Server Components cannot set cookies. The middleware refreshes the session instead.
        }
      },
    },
  });
}

/** Bypasses every database policy. Use it only for work that no user is allowed to do directly. */
export function createServiceClient() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, withoutSession);
}
