import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { hasSupabaseEnv } from "./env";
import { createSessionClient } from "./server";

/** The signed-in staff member, or null. `getUser` asks Supabase, so a forged or revoked session fails here. */
export const getStaff = cache(async () => {
  if (!hasSupabaseEnv()) {
    return null;
  }

  const supabase = await createSessionClient();
  const { data: auth } = await supabase.auth.getUser();

  if (!auth.user) {
    return null;
  }

  const { data: entry } = await supabase.from("staff").select("user_id").eq("user_id", auth.user.id).maybeSingle();

  return entry ? { email: auth.user.email ?? "", supabase } : null;
});

/** Call this first in every dashboard page and action. A layout check alone does not protect them. */
export async function requireStaff() {
  const staff = await getStaff();

  if (!staff) {
    redirect("/login");
  }

  return staff;
}
