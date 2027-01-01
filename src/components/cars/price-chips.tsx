import Link from "next/link";
import type { CarsFilters } from "@/lib/utils/car-filters";
import { createCarsHref, priceRanges } from "@/lib/utils/car-filters";
import { cn } from "@/lib/utils/cn";

type PriceChipsProps = {
  filters?: CarsFilters;
};

export function PriceChips({ filters }: PriceChipsProps) {
  return (
    <nav aria-label="تصفّح حسب السعر بالدينار" className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 py-1">
      {priceRanges.map((range) => {
        const isActive = filters?.minPrice === range.minPrice && filters?.maxPrice === range.maxPrice;
        const nextPrice = isActive ? { maxPrice: "", minPrice: "" } : range;

        return (
          <Link
            aria-current={isActive ? "true" : undefined}
            className={cn(
              "inline-flex min-h-11 shrink-0 items-center rounded-full border px-4 text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500",
              isActive
                ? "border-red-600 bg-red-600 text-white"
                : "border-white/20 bg-navy-950/50 text-body-copy hover:bg-white/15",
            )}
            href={createCarsHref({ ...filters, maxPrice: nextPrice.maxPrice, minPrice: nextPrice.minPrice })}
            key={range.label}
          >
            {range.label}
          </Link>
        );
      })}
    </nav>
  );
}
