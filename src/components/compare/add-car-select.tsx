"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { createCompareHref } from "@/lib/utils/compare";

type AddCarSelectProps = {
  carIds: string[];
  options: Array<{ id: string; label: string }>;
};

export function AddCarSelect({ carIds, options }: AddCarSelectProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <label className="grid w-full max-w-md gap-2 text-sm font-bold">
      {carIds.length ? "أضف سيارة للمقارنة" : "اختر أول سيارة"}
      <select
        className="min-h-12 w-full min-w-0 rounded-lg border border-slate-300 bg-white px-4 text-base text-navy-950 outline-none transition focus:border-red-600 focus-visible:ring-2 focus-visible:ring-primary/60 disabled:opacity-60 [color-scheme:light]"
        disabled={isPending}
        onChange={(event) => {
          const href = createCompareHref([...carIds, event.target.value]);

          startTransition(() => router.push(href, { scroll: false }));
        }}
        value=""
      >
        <option disabled value="">
          {isPending ? "نضيف السيارة..." : "اختر سيارة"}
        </option>
        {options.map((option) => (
          <option key={option.id} value={option.id}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
