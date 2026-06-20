import Link from "next/link";
import { X } from "lucide-react";
import { CarCard } from "@/components/cars/car-card";
import { FiltersPanel } from "@/components/cars/filters-panel";
import { ListingsHero } from "@/components/hero/listings-hero";
import { FinalCtaBand } from "@/components/layout/final-cta-band";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { getCarsPageData } from "@/lib/data/cars-page";
import type { CarsFilters } from "@/lib/utils/car-filters";
import { parseCarsFilters, removeCarsFilter } from "@/lib/utils/car-filters";

type CarsPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function getCategoryLabel(category: CarsFilters["category"]) {
  if (category === "german") {
    return "ألمانية";
  }

  if (category === "korean") {
    return "كورية";
  }

  return "كهربائية";
}

function buildActiveFilters(filters: CarsFilters) {
  return [
    filters.brand ? { href: `?${removeCarsFilter(filters, "brand").toString()}`, key: "brand", label: `الماركة: ${filters.brand}` } : null,
    filters.category
      ? {
          href: `?${removeCarsFilter(filters, "category").toString()}`,
          key: "category",
          label: `الفئة: ${getCategoryLabel(filters.category)}`,
        }
      : null,
    filters.minPrice ? { href: `?${removeCarsFilter(filters, "minPrice").toString()}`, key: "minPrice", label: `أقل سعر: ${filters.minPrice}` } : null,
    filters.maxPrice ? { href: `?${removeCarsFilter(filters, "maxPrice").toString()}`, key: "maxPrice", label: `أعلى سعر: ${filters.maxPrice}` } : null,
    filters.minYear ? { href: `?${removeCarsFilter(filters, "minYear").toString()}`, key: "minYear", label: `من سنة: ${filters.minYear}` } : null,
    filters.maxYear ? { href: `?${removeCarsFilter(filters, "maxYear").toString()}`, key: "maxYear", label: `إلى سنة: ${filters.maxYear}` } : null,
    filters.maxMileage
      ? { href: `?${removeCarsFilter(filters, "maxMileage").toString()}`, key: "maxMileage", label: `أقصى ممشى: ${filters.maxMileage}` }
      : null,
    filters.transmission
      ? { href: `?${removeCarsFilter(filters, "transmission").toString()}`, key: "transmission", label: `ناقل الحركة: ${filters.transmission}` }
      : null,
    filters.fuelType ? { href: `?${removeCarsFilter(filters, "fuelType").toString()}`, key: "fuelType", label: `الوقود: ${filters.fuelType}` } : null,
  ].filter(Boolean) as Array<{ href: string; key: string; label: string }>;
}

export default async function CarsPage({ searchParams }: CarsPageProps) {
  const resolvedSearchParams = await searchParams;
  const filters = parseCarsFilters(resolvedSearchParams);
  const { cars, featuredCars, options } = await getCarsPageData(filters);
  const activeFilters = buildActiveFilters(filters);
  const ctaImage = featuredCars[0]?.images[0] ?? cars[0]?.images[0];
  const electricCount = cars.filter((car) => car.category === "electric" || car.fuel_type === "كهرباء").length;
  const featuredCount = cars.filter((car) => car.is_featured).length;
  const averagePrice = cars.length ? Math.round(cars.reduce((total, car) => total + car.price, 0) / cars.length) : 0;

  return (
    <>
      <Header />
      <main className="min-h-screen bg-navy-950 text-body-copy">
        <ListingsHero
          brands={options.brands}
          featuredCars={featuredCars.length ? featuredCars : cars}
          filters={filters}
          resultsCount={cars.length}
        />

        <section className="relative z-10 overflow-hidden rounded-b-[2.25rem] rounded-t-[2.25rem] bg-light-surface py-10 text-navy-950 md:rounded-b-[3.25rem] md:rounded-t-[3.25rem]">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 md:px-8">
            <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
              <FiltersPanel filters={filters} options={options} />

              <section className="grid gap-6">
                <div className="overflow-hidden rounded-[calc(var(--radius)+0.5rem)] bg-navy-950 text-white shadow-[0_28px_80px_rgba(11,18,32,0.14)]">
                  <div className="grid gap-6 bg-[radial-gradient(circle_at_top_left,_rgba(220,38,38,0.24),_transparent_18rem),linear-gradient(135deg,_rgba(22,34,59,0.98),_rgba(11,18,32,0.98))] p-5 md:p-6">
                    <div className="grid gap-2">
                      <p className="text-sm font-bold text-red-500">المخزون المختار</p>
                      <h2 className="font-heading text-3xl font-bold leading-tight md:text-4xl">
                        سيارات جاهزة للمعاينة ببيانات واضحة
                      </h2>
                      <p className="max-w-2xl text-sm leading-7 text-body-copy/72">
                        اختر حسب السعر والفئة وسنة الصنع، ثم افتح صفحة السيارة لمراجعة الصورة والمواصفات قبل التواصل.
                      </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                      <div className="rounded-[calc(var(--radius)-0.25rem)] border border-white/10 px-4 py-3">
                        <p className="text-xs font-bold text-body-copy/56">نتائج ظاهرة</p>
                        <p className="mt-2 text-3xl font-bold" dir="ltr">
                          {cars.length.toLocaleString("en-US")}
                        </p>
                      </div>
                      <div className="rounded-[calc(var(--radius)-0.25rem)] border border-white/10 px-4 py-3">
                        <p className="text-xs font-bold text-body-copy/56">اختيارات مميزة</p>
                        <p className="mt-2 text-3xl font-bold" dir="ltr">
                          {featuredCount.toLocaleString("en-US")}
                        </p>
                      </div>
                      <div className="rounded-[calc(var(--radius)-0.25rem)] border border-white/10 px-4 py-3">
                        <p className="text-xs font-bold text-body-copy/56">كهربائية</p>
                        <p className="mt-2 text-3xl font-bold" dir="ltr">
                          {electricCount.toLocaleString("en-US")}
                        </p>
                      </div>
                      <div className="rounded-[calc(var(--radius)-0.25rem)] border border-white/10 px-4 py-3">
                        <p className="text-xs font-bold text-body-copy/56">متوسط السعر</p>
                        <p className="mt-2 text-3xl font-bold" dir="ltr">
                          {averagePrice.toLocaleString("en-US")} د.أ
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {activeFilters.length ? (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-[calc(var(--radius)+0.125rem)] border border-slate-200 bg-white px-4 py-3">
                    <div className="flex flex-wrap gap-2">
                      {activeFilters.map((filter) => (
                        <Link
                          className="inline-flex items-center gap-2 rounded-full bg-red-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                          href={filter.href === "?" ? "/cars" : filter.href}
                          key={filter.key}
                        >
                          {filter.label}
                          <X aria-hidden="true" size={14} />
                        </Link>
                      ))}
                    </div>

                    <Link
                      className="text-sm font-bold text-red-600 transition hover:text-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                      href="/cars"
                    >
                      مسح جميع الفلاتر
                    </Link>
                  </div>
                ) : null}

                {cars.length ? (
                  <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {cars.map((car) => (
                      <CarCard car={car} hideBadge hideBrand imageAspect="tall" key={car.id} />
                    ))}
                  </div>
                ) : (
                  <div className="grid min-h-[320px] place-items-center rounded-[calc(var(--radius)+0.25rem)] border border-dashed border-gray-300 bg-white px-6 text-center">
                    <div className="grid gap-4">
                      <h2 className="font-heading text-2xl font-bold text-navy-950">لا توجد سيارات مطابقة حاليا</h2>
                      <p className="max-w-md text-sm leading-7 text-slate-600">
                        جرّب توسيع مدى السعر أو السنة أو إزالة بعض الفلاتر للوصول إلى نتائج أكثر.
                      </p>
                      <div>
                        <Link
                          className="inline-flex items-center justify-center rounded-full bg-red-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                          href="/cars"
                        >
                          إعادة التصفير
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </section>
            </div>
          </div>
        </section>

        {ctaImage ? (
          <FinalCtaBand
            buttonLabel="أرسل استفسارك الآن"
            headline={["دعنا نختصر", "عليك وقت", "المقارنة"]}
            hideBadge
            image={ctaImage}
          />
        ) : null}
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
