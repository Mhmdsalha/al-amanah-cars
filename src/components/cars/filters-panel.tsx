"use client";

import { useEffect, useState, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { CarsFilters } from "@/lib/utils/car-filters";
import { countActiveCarsFilters, createCarsSearchParams } from "@/lib/utils/car-filters";

type FilterOptions = {
  brands: string[];
  fuelTypes: string[];
  transmissions: string[];
};

type FiltersPanelProps = {
  filters: CarsFilters;
  options: FilterOptions;
};

const categories = [
  { label: "كل الفئات", value: "" },
  { label: "ألمانية", value: "german" },
  { label: "كورية", value: "korean" },
  { label: "كهربائية", value: "electric" },
];

const numberFieldClassName =
  "min-h-11 w-full min-w-0 rounded-lg border border-white/10 bg-white/95 px-4 text-sm text-navy-950 outline-none transition placeholder:text-slate-600 focus:border-red-600 focus-visible:ring-2 focus-visible:ring-primary/60";

const selectFieldClassName =
  "min-h-11 w-full min-w-0 rounded-lg border border-white/10 bg-white/95 px-4 text-sm text-navy-950 outline-none transition focus:border-red-600 focus-visible:ring-2 focus-visible:ring-primary/60";

function FilterFields({
  draftFilters,
  onChange,
  options,
}: {
  draftFilters: CarsFilters;
  onChange: (key: keyof CarsFilters, value: string) => void;
  options: FilterOptions;
}) {
  return (
    <div className="grid gap-4">
      <label className="grid min-w-0 gap-2 text-sm font-bold text-navy-950">
        الماركة
        <select
          className={selectFieldClassName}
          value={draftFilters.brand}
          onChange={(event) => onChange("brand", event.target.value)}
        >
          <option value="">كل الماركات</option>
          {options.brands.map((brand) => (
            <option key={brand} value={brand}>
              {brand}
            </option>
          ))}
        </select>
      </label>

      <label className="grid min-w-0 gap-2 text-sm font-bold text-navy-950">
        الفئة
        <select
          className={selectFieldClassName}
          value={draftFilters.category}
          onChange={(event) => onChange("category", event.target.value)}
        >
          {categories.map((category) => (
            <option key={category.value || "all"} value={category.value}>
              {category.label}
            </option>
          ))}
        </select>
      </label>

      <div className="grid grid-cols-2 gap-3 [grid-template-columns:minmax(0,1fr)_minmax(0,1fr)]">
        <label className="grid min-w-0 gap-2 text-sm font-bold text-navy-950">
          أقل سعر
          <input
            className={numberFieldClassName}
            inputMode="numeric"
            placeholder="30000"
            value={draftFilters.minPrice}
            onChange={(event) => onChange("minPrice", event.target.value)}
          />
        </label>
        <label className="grid min-w-0 gap-2 text-sm font-bold text-navy-950">
          أعلى سعر
          <input
            className={numberFieldClassName}
            inputMode="numeric"
            placeholder="80000"
            value={draftFilters.maxPrice}
            onChange={(event) => onChange("maxPrice", event.target.value)}
          />
        </label>
      </div>

      <div className="grid grid-cols-2 gap-3 [grid-template-columns:minmax(0,1fr)_minmax(0,1fr)]">
        <label className="grid min-w-0 gap-2 text-sm font-bold text-navy-950">
          من سنة
          <input
            className={numberFieldClassName}
            inputMode="numeric"
            placeholder="2021"
            value={draftFilters.minYear}
            onChange={(event) => onChange("minYear", event.target.value)}
          />
        </label>
        <label className="grid min-w-0 gap-2 text-sm font-bold text-navy-950">
          إلى سنة
          <input
            className={numberFieldClassName}
            inputMode="numeric"
            placeholder="2024"
            value={draftFilters.maxYear}
            onChange={(event) => onChange("maxYear", event.target.value)}
          />
        </label>
      </div>

      <label className="grid min-w-0 gap-2 text-sm font-bold text-navy-950">
        أقصى ممشى
        <input
          className={numberFieldClassName}
          inputMode="numeric"
          placeholder="25000"
          value={draftFilters.maxMileage}
          onChange={(event) => onChange("maxMileage", event.target.value)}
        />
      </label>

      <label className="grid min-w-0 gap-2 text-sm font-bold text-navy-950">
        ناقل الحركة
        <select
          className={selectFieldClassName}
          value={draftFilters.transmission}
          onChange={(event) => onChange("transmission", event.target.value)}
        >
          <option value="">الكل</option>
          {options.transmissions.map((transmission) => (
            <option key={transmission} value={transmission}>
              {transmission}
            </option>
          ))}
        </select>
      </label>

      <label className="grid min-w-0 gap-2 text-sm font-bold text-navy-950">
        نوع الوقود
        <select
          className={selectFieldClassName}
          value={draftFilters.fuelType}
          onChange={(event) => onChange("fuelType", event.target.value)}
        >
          <option value="">الكل</option>
          {options.fuelTypes.map((fuelType) => (
            <option key={fuelType} value={fuelType}>
              {fuelType}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}

export function FiltersPanel({ filters, options }: FiltersPanelProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [draftFilters, setDraftFilters] = useState<CarsFilters>(filters);

  useEffect(() => {
    setDraftFilters(filters);
  }, [filters]);

  function updateFilter(key: keyof CarsFilters, value: string) {
    setDraftFilters((currentFilters) => ({
      ...currentFilters,
      [key]: value,
    }));
  }

  function applyFilters(nextFilters: CarsFilters) {
    const searchParams = createCarsSearchParams(nextFilters);

    startTransition(() => {
      router.push(searchParams.size ? `${pathname}?${searchParams.toString()}` : pathname);
      setIsSheetOpen(false);
    });
  }

  function resetFilters() {
    const emptyFilters: CarsFilters = {
      brand: "",
      category: "",
      fuelType: "",
      maxMileage: "",
      maxPrice: "",
      maxYear: "",
      minPrice: "",
      minYear: "",
      transmission: "",
    };

    setDraftFilters(emptyFilters);
    applyFilters(emptyFilters);
  }

  return (
    <>
      <div className="lg:hidden">
        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
          <SheetTrigger asChild>
            <Button className="w-full justify-between rounded-lg px-4" variant="default">
              <span>الفلاتر</span>
              <span className="inline-flex items-center gap-2">
                {countActiveCarsFilters(filters) ? <span>{countActiveCarsFilters(filters)}</span> : null}
                <SlidersHorizontal aria-hidden="true" size={18} />
              </span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[min(92vw,28rem)] overflow-x-hidden overflow-y-auto p-5">
            <SheetHeader className="mb-5">
              <SheetTitle>فلترة المخزون</SheetTitle>
              <SheetDescription>اختر المعايير ثم طبّق النتائج من الجهة اليمنى كما يلائم الواجهة العربية.</SheetDescription>
            </SheetHeader>
            <FilterFields draftFilters={draftFilters} onChange={updateFilter} options={options} />
            <div className="mt-5 grid gap-3">
              <Button className="w-full rounded-lg" disabled={isPending} onClick={() => applyFilters(draftFilters)}>
                {isPending ? "جاري التطبيق" : "تطبيق الفلاتر"}
              </Button>
              <Button className="w-full rounded-lg" disabled={isPending} onClick={resetFilters} variant="outline">
                إعادة الضبط
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      <aside className="hidden self-start lg:block lg:sticky lg:top-24">
        <div className="glass-panel grid gap-5 overflow-hidden rounded-lg p-5">
          <div className="grid gap-2 text-start">
            <h2 className="font-heading text-2xl font-bold text-white">فلترة المخزون</h2>
            <p className="text-sm leading-6 text-body-copy/72">حدّث النتائج عبر الرابط نفسه وشاركها بسهولة.</p>
          </div>
          <FilterFields draftFilters={draftFilters} onChange={updateFilter} options={options} />
          <div className="grid gap-3">
            <Button className="w-full rounded-lg" disabled={isPending} onClick={() => applyFilters(draftFilters)}>
              {isPending ? "جاري التطبيق" : "تطبيق الفلاتر"}
            </Button>
            <Button className="w-full rounded-lg" disabled={isPending} onClick={resetFilters} variant="outline">
              إعادة الضبط
            </Button>
          </div>
        </div>
      </aside>
    </>
  );
}
