"use client";

import Image from "next/image";
import { InventoryHeroSearch } from "@/components/cars/inventory-hero-search";
import type { Car } from "@/lib/types/car";
import type { CarsFilters } from "@/lib/utils/car-filters";
import { getStaggerDelay } from "@/lib/design/motion";
import { HeroShell, getHeroEnterStyle } from "./hero-primitives";

type ListingsHeroProps = {
  brands: string[];
  featuredCars: Car[];
  filters: CarsFilters;
  resultsCount: number;
};

export function ListingsHero({
  brands,
  featuredCars,
  filters,
  resultsCount,
}: ListingsHeroProps) {
  const heroImage = featuredCars[0]?.images[0] ?? "/cars/bmw-m4-competition.jpg";
  const hasActiveFilters = Object.values(filters).some(Boolean);

  return (
    <HeroShell
      className="relative z-10 rounded-b-[2.25rem] bg-[linear-gradient(180deg,_#0B1220_0%,_#101A2E_100%)] pb-12 pt-10 md:rounded-b-[3.25rem] md:pb-14 md:pt-12"
      id="inventory-hero"
    >
      <div className="glass-panel relative overflow-hidden rounded-[calc(var(--radius)+0.75rem)] p-5 md:p-8">
        <div className="absolute inset-0">
          <Image
            alt="سيارة فاخرة من مخزون الأمانة"
            className="object-cover object-[center_58%] opacity-45 saturate-[0.9]"
            fill
            priority
            sizes="100vw"
            src={heroImage}
          />
          <div className="absolute inset-0 bg-[linear-gradient(100deg,_rgba(11,18,32,0.96)_0%,_rgba(11,18,32,0.78)_43%,_rgba(11,18,32,0.42)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_82%_20%,_rgba(220,38,38,0.18),_transparent_22rem)]" />
        </div>

        <div className="relative grid gap-6">
          <div className="grid max-w-4xl gap-3 text-start">
            <h1 className="hero-enter font-heading text-3xl font-bold leading-[1.16] text-white md:text-5xl md:leading-[1.18]" style={getHeroEnterStyle(getStaggerDelay(1))}>
              تصفّح السيارات وفق السعر، الفئة، وسنة الصنع
            </h1>
            <p className="hero-enter max-w-3xl text-base leading-8 text-body-copy/76" style={getHeroEnterStyle(getStaggerDelay(2))}>
              البحث السريع يبدأ من هنا، ثم تتابع الفلاتر التفصيلية داخل القائمة نفسها بدون فقدان السياق.
            </p>
          </div>

          <div className="hero-enter grid gap-3" style={getHeroEnterStyle(getStaggerDelay(3))}>
            <InventoryHeroSearch brands={brands} filters={filters} />
            <p className="text-sm text-body-copy/72">
              {hasActiveFilters ? (
                <>
                  <span dir="ltr">{resultsCount.toLocaleString("en-US")}</span>
                  <span> نتيجة مطابقة للفلاتر الحالية.</span>
                </>
              ) : (
                "ابدأ بتصفية السيارات من الشريط أعلاه أو أكمل عبر الفلاتر التفصيلية أسفل الصفحة."
              )}
            </p>
          </div>
        </div>
      </div>
    </HeroShell>
  );
}
