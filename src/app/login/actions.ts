"use server";

import { redirect } from "next/navigation";
import { isOverLimit } from "@/lib/supabase/attempts";
import { canSaveSellRequests } from "@/lib/supabase/env";
import { createSessionClient } from "@/lib/supabase/server";

export type LoginState = { email: string; error: string };

const quarterHour = 15 * 60;

export async function logIn(_state: LoginState, form: FormData): Promise<LoginState> {
  const email = String(form.get("email") ?? "").trim().toLowerCase().slice(0, 254);
  const password = String(form.get("password") ?? "").slice(0, 200);

  if (!canSaveSellRequests()) {
    return { email, error: "لوحة التحكم غير مفعّلة بعد." };
  }

  if (!email || !password) {
    return { email, error: "اكتب البريد وكلمة المرور." };
  }

  // The second limit slows down guessing one account from many addresses.
  const isLimited =
    (await isOverLimit("login", { max: 5, windowSeconds: quarterHour })) ||
    (await isOverLimit("login-email", { max: 20, windowSeconds: quarterHour }, email));

  if (isLimited) {
    return { email, error: "محاولات كثيرة. انتظر ربع ساعة ثم جرّب مرة ثانية." };
  }

  const supabase = await createSessionClient();
  const { data } = await supabase.auth.signInWithPassword({ email, password });
  const { data: entry } = data.user
    ? await supabase.from("staff").select("user_id").eq("user_id", data.user.id).maybeSingle()
    : { data: null };

  if (!entry) {
    if (data.user) {
      await supabase.auth.signOut();
    }

    // One message for every case, so it does not reveal which emails have accounts.
    return { email, error: "البريد أو كلمة المرور غير صحيحة." };
  }

  redirect("/dashboard");
}

export async function logOut() {
  await (await createSessionClient()).auth.signOut();
  redirect("/login");
}
