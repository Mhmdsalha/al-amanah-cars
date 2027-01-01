"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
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
import { categoryLabels, countActiveCarsFilters, createCarsHref, emptyCarsFilters } from "@/lib/utils/car-filters";

type FilterOptions = {
  brands: string[];
  fuelTypes: string[];
  transmissions: string[];
};

type FiltersPanelProps = {
  filters: CarsFilters;
  options: FilterOptions;
};

const categories = [{ label: "كل الفئات", value: "" }, ...Object.entries(categoryLabels).map(([value, label]) => ({ label, value }))];

const fieldClassName =
  "min-h-11 w-full min-w-0 rounded-lg border border-slate-300 bg-white px-4 text-base text-navy-950 outline-none transition placeholder:text-slate-500 focus:border-red-600 focus-visible:ring-2 focus-visible:ring-primary/60 md:text-sm [color-scheme:light]";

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
      <label className="grid min-w-0 gap-2 text-sm font-bold">
        الماركة
        <select
          className={fieldClassName}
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

      <label className="grid min-w-0 gap-2 text-sm font-bold">
        الفئة
        <select
          className={fieldClassName}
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
        <label className="grid min-w-0 gap-2 text-sm font-bold">
          أقل سعر
          <input
            className={fieldClassName}
            inputMode="numeric"
            placeholder="مثال: 30000"
            value={draftFilters.minPrice}
            onChange={(event) => onChange("minPrice", event.target.value)}
          />
        </label>
        <label className="grid min-w-0 gap-2 text-sm font-bold">
          أعلى سعر
          <input
            className={fieldClassName}
            inputMode="numeric"
            placeholder="مثال: 80000"
            value={draftFilters.maxPrice}
            onChange={(event) => onChange("maxPrice", event.target.value)}
          />
        </label>
      </div>

      <div className="grid grid-cols-2 gap-3 [grid-template-columns:minmax(0,1fr)_minmax(0,1fr)]">
        <label className="grid min-w-0 gap-2 text-sm font-bold">
          من سنة
          <input
            className={fieldClassName}
            inputMode="numeric"
            placeholder="مثال: 2021"
            value={draftFilters.minYear}
            onChange={(event) => onChange("minYear", event.target.value)}
          />
        </label>
        <label className="grid min-w-0 gap-2 text-sm font-bold">
          إلى سنة
          <input
            className={fieldClassName}
            inputMode="numeric"
            placeholder="مثال: 2024"
            value={draftFilters.maxYear}
            onChange={(event) => onChange("maxYear", event.target.value)}
          />
        </label>
      </div>

      <label className="grid min-w-0 gap-2 text-sm font-bold">
        أقصى ممشى
        <input
          className={fieldClassName}
          inputMode="numeric"
          placeholder="مثال: 25000"
          value={draftFilters.maxMileage}
          onChange={(event) => onChange("maxMileage", event.target.value)}
        />
      </label>

      <label className="grid min-w-0 gap-2 text-sm font-bold">
        ناقل الحركة
        <select
          className={fieldClassName}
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

      <label className="grid min-w-0 gap-2 text-sm font-bold">
        نوع الوقود
        <select
          className={fieldClassName}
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

function useDraftFilters(filters: CarsFilters, onApplied?: () => void) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [draftFilters, setDraftFilters] = useState<CarsFilters>(filters);

  useEffect(() => {
    setDraftFilters(filters);
  }, [filters]);

  function applyFilters(nextFilters: CarsFilters) {
    startTransition(() => {
      router.push(createCarsHref(nextFilters), { scroll: false });
      onApplied?.();
    });
  }

  return {
    apply: () => applyFilters(draftFilters),
    draftFilters,
    isPending,
    reset: () => {
      setDraftFilters(emptyCarsFilters);
      applyFilters(emptyCarsFilters);
    },
    update: (key: keyof CarsFilters, value: string) =>
      setDraftFilters((currentFilters) => ({ ...currentFilters, [key]: value })),
  };
}

export function MobileFilters({ filters, options }: FiltersPanelProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { apply, draftFilters, isPending, reset, update } = useDraftFilters(filters, () => setIsOpen(false));
  const activeCount = countActiveCarsFilters(filters);

  return (
    <Sheet onOpenChange={setIsOpen} open={isOpen}>
      <SheetTrigger asChild>
        <Button className="shrink-0 rounded-xl px-4 lg:hidden">
          <SlidersHorizontal aria-hidden="true" size={18} />
          الفلاتر
          {activeCount ? <span dir="ltr">({activeCount})</span> : null}
        </Button>
      </SheetTrigger>
      <SheetContent className="w-[min(92vw,28rem)] content-start overflow-y-auto overflow-x-hidden bg-navy-900 p-5 text-body-copy" side="right">
        <SheetHeader>
          <SheetTitle>فلترة السيارات</SheetTitle>
          <SheetDescription>اختر ما يناسبك ثم اعرض النتائج.</SheetDescription>
        </SheetHeader>
        <FilterFields draftFilters={draftFilters} onChange={update} options={options} />
        <div className="sticky -bottom-5 -mx-5 -mb-5 grid grid-cols-2 gap-3 border-t border-white/10 bg-navy-900 p-5">
          <Button disabled={isPending} onClick={apply}>
            {isPending ? "جارٍ التطبيق" : "اعرض النتائج"}
          </Button>
          <Button disabled={isPending} onClick={reset} variant="outline">
            مسح الكل
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export function DesktopFilters({ filters, options }: FiltersPanelProps) {
  const { apply, draftFilters, isPending, reset, update } = useDraftFilters(filters);

  return (
    <aside className="hidden self-start lg:sticky lg:top-24 lg:block">
      <form
        className="grid gap-5 rounded-2xl border border-slate-200 bg-white p-5 text-navy-950 shadow-[0_18px_50px_rgba(15,23,42,0.08)]"
        onSubmit={(event) => {
          event.preventDefault();
          apply();
        }}
      >
        <h2 className="font-heading text-xl font-bold">فلترة السيارات</h2>
        <FilterFields draftFilters={draftFilters} onChange={update} options={options} />
        <div className="grid gap-3">
          <Button disabled={isPending} type="submit">
            {isPending ? "جارٍ التطبيق" : "اعرض النتائج"}
          </Button>
          <Button
            className="border-slate-300 bg-white text-navy-950 hover:bg-slate-100"
            disabled={isPending}
            onClick={reset}
            variant="outline"
          >
            مسح الكل
          </Button>
        </div>
      </form>
    </aside>
  );
}
