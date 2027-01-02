import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/forms/login-form";
import { getStaff } from "@/lib/supabase/staff";

export const metadata: Metadata = { robots: { follow: false, index: false }, title: "دخول الموظفين" };
export const dynamic = "force-dynamic";

export default async function LoginPage() {
  if (await getStaff()) {
    redirect("/dashboard");
  }

  return (
    <main className="grid min-h-screen place-items-center bg-navy-950 px-4 py-10">
      <div className="grid w-full max-w-md gap-8">
        <Link className="justify-self-center" href="/">
          <Image alt="الأمانة للسيارات" height={35} priority src="/brand/logo-full.png" width={220} />
        </Link>
        <div className="grid gap-6 rounded-3xl bg-white p-6 text-navy-950 md:p-8">
          <h1 className="font-heading text-2xl font-bold">دخول الموظفين</h1>
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
