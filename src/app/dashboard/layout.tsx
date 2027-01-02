import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = { robots: { follow: false, index: false }, title: "لوحة التحكم" };
export const dynamic = "force-dynamic";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return children;
}
