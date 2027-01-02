import type { ReactNode } from "react";
import Link from "next/link";
import { LogOut } from "lucide-react";
import { logOut } from "@/app/login/actions";
import { requireStaff } from "@/lib/supabase/staff";
import { DashboardNav } from "./dashboard-nav";

/** Every dashboard page renders inside this, and it checks access before showing anything. */
export async function DashboardShell({ action, children, title }: { action?: ReactNode; children: ReactNode; title: string }) {
  const { email, supabase } = await requireStaff();
  const { count } = await supabase
    .from("sell_requests")
    .select("id", { count: "exact", head: true })
    .eq("status", "new");

  return (
    <div className="min-h-screen bg-light-surface text-navy-950">
      <header className="bg-navy-950 text-body-copy">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 md:px-8">
          <DashboardNav newRequests={count ?? 0} />
          <div className="ms-auto flex items-center gap-1">
            <span className="hidden text-sm text-body-copy/75 lg:inline" dir="ltr">
              {email}
            </span>
            <Link className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-bold hover:bg-white/10" href="/">
              الموقع
            </Link>
            <form action={logOut}>
              <button
                className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-bold hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-600"
                type="submit"
              >
                <LogOut aria-hidden="true" size={18} />
                خروج
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto grid max-w-6xl gap-6 px-4 py-8 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-heading text-3xl font-bold">{title}</h1>
          {action}
        </div>
        {children}
      </main>
    </div>
  );
}
