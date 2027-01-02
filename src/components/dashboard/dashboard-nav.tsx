"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils/cn";

export function DashboardNav({ newRequests }: { newRequests: number }) {
  const isRequests = usePathname().startsWith("/dashboard/requests");
  const items = [
    { href: "/dashboard", isActive: !isRequests, label: "السيارات" },
    { href: "/dashboard/requests", isActive: isRequests, label: newRequests ? `طلبات البيع (${newRequests})` : "طلبات البيع" },
  ];

  return (
    <nav aria-label="لوحة التحكم" className="flex gap-1">
      {items.map((item) => (
        <Link
          aria-current={item.isActive ? "page" : undefined}
          className={cn(
            "inline-flex min-h-11 items-center whitespace-nowrap rounded-full px-4 text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-600",
            item.isActive ? "bg-white text-navy-950" : "text-body-copy hover:bg-white/10",
          )}
          href={item.href}
          key={item.href}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
