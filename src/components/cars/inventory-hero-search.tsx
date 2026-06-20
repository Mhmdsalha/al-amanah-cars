"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { CarsFilters } from "@/lib/utils/car-filters";
import { cn } from "@/lib/utils/cn";

type InventoryHeroSearchProps = {
  brands: string[];
  className?: string;
  filters?: Partial<CarsFilters>;
};

const categories = [
  { label: "كل الفئات", value: "" },
  { label: "ألمانية", value: "german" },
  { label: "كورية", value: "korean" },
  { label: "كهربائية", value: "electric" },
];

const fieldClassName =
  "min-h-12 w-full min-w-0 rounded-[1.05rem] border border-white/10 bg-white/10 px-4 text-sm text-white outline-none transition placeholder:text-body-copy/55 focus:border-red-600 focus-visible:ring-2 focus-visible:ring-primary/55";

export function InventoryHeroSearch({
  brands,
  className,
  filters,
}: InventoryHeroSearchProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function handleSubmit(formData: FormData) {
    const searchParams = new URLSearchParams();
    const entries = [
      ["brand", formData.get("brand")?.toString() ?? ""],
      ["category", formData.get("category")?.toString() ?? ""],
      ["maxPrice", formData.get("maxPrice")?.toString() ?? ""],
      ["minYear", formData.get("minYear")?.toString() ?? ""],
    ] as const;

    entries.forEach(([key, value]) => {
      if (value) {
        searchParams.set(key, value);
      }
    });

    startTransition(() => {
      router.push(searchParams.size ? `/cars?${searchParams.toString()}` : "/cars");
    });
  }

  return (
    <form
      action={handleSubmit}
      className={cn(
        "glass-panel grid min-w-0 gap-3 overflow-hidden rounded-[calc(var(--radius)+0.5rem)] p-3 md:grid-cols-2 md:items-end xl:grid-cols-[1.25fr_1fr_1fr_1fr_auto]",
        className,
      )}
    >
      <label className="grid min-w-0 gap-2 text-start text-sm font-bold text-body-copy/72">
        الماركة
        <select className={fieldClassName} defaultValue={filters?.brand ?? ""} name="brand">
          <option className="bg-navy-900 text-white" value="">
            كل الماركات
          </option>
          {brands.map((brand) => (
            <option className="bg-navy-900 text-white" key={brand} value={brand}>
              {brand}
            </option>
          ))}
        </select>
      </label>

      <label className="grid min-w-0 gap-2 text-start text-sm font-bold text-body-copy/72">
        الفئة
        <select className={fieldClassName} defaultValue={filters?.category ?? ""} name="category">
          {categories.map((category) => (
            <option className="bg-navy-900 text-white" key={category.value || "all"} value={category.value}>
              {category.label}
            </option>
          ))}
        </select>
      </label>

      <label className="grid min-w-0 gap-2 text-start text-sm font-bold text-body-copy/72">
        السعر الأعلى
        <input
          className={fieldClassName}
          defaultValue={filters?.maxPrice ?? ""}
          inputMode="numeric"
          name="maxPrice"
          placeholder="مثال: 50000"
        />
      </label>

      <label className="grid min-w-0 gap-2 text-start text-sm font-bold text-body-copy/72">
        من سنة
        <input
          className={fieldClassName}
          defaultValue={filters?.minYear ?? ""}
          inputMode="numeric"
          name="minYear"
          placeholder="2022"
        />
      </label>

      <Button className="min-h-12 w-full rounded-[1.05rem] px-6 md:col-span-2 xl:col-span-1" disabled={isPending} type="submit">
        <Search aria-hidden="true" size={18} />
        {isPending ? "جارٍ البحث" : "ابحث الآن"}
      </Button>
    </form>
  );
}
