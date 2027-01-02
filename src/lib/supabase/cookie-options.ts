import type { CookieOptions } from "@supabase/ssr";

// Only the server talks to Supabase, so scripts in the page never need to read the session.
export const cookieOptions: CookieOptions = {
  httpOnly: true,
  path: "/",
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
};
