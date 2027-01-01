"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import type { CarsFilters, CarsSort } from "@/lib/utils/car-filters";
import { createCarsHref, sortOptions } from "@/lib/utils/car-filters";

type SortSelectProps = {
  filters: CarsFilters;
};

export function SortSelect({ filters }: SortSelectProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <select
      aria-label="ترتيب السيارات"
      className="min-h-11 min-w-0 rounded-xl border border-slate-300 bg-white px-3 text-sm font-bold text-navy-950 outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-60 [color-scheme:light]"
      disabled={isPending}
      onChange={(event) => {
        const sort = event.target.value as CarsSort;

        startTransition(() => router.push(createCarsHref({ ...filters, sort }), { scroll: false }));
      }}
      value={filters.sort}
    >
      {sortOptions.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
