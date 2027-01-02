"use client";

import { useActionState } from "react";
import { logIn } from "@/app/login/actions";
import { TextField } from "@/components/forms/field";
import { Button } from "@/components/ui/button";

export function LoginForm() {
  const [state, submit, isPending] = useActionState(logIn, { email: "", error: "" });

  return (
    <form action={submit} className="grid gap-5">
      <TextField
        autoComplete="username"
        defaultValue={state.email}
        dir="ltr"
        key={state.email}
        label="البريد الإلكتروني"
        name="email"
        required
        type="email"
      />
      <TextField autoComplete="current-password" dir="ltr" label="كلمة المرور" name="password" required type="password" />
      <p className="text-sm font-bold leading-7 text-red-700 empty:hidden" role="alert">
        {state.error}
      </p>
      <Button className="rounded-full" disabled={isPending} size="lg" type="submit">
        {isPending ? "نتحقق..." : "دخول"}
      </Button>
    </form>
  );
}
