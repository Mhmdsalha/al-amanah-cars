import type { Metadata } from "next";
import Link from "next/link";
import { X } from "lucide-react";
import { CarCard } from "@/components/cars/car-card";
import { DesktopFilters, MobileFilters } from "@/components/cars/filters-panel";
import { SortSelect } from "@/components/cars/sort-select";
import { ListingsHero } from "@/components/hero/listings-hero";
import { FinalCtaBand } from "@/components/layout/final-cta-band";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { getCarsPageData } from "@/lib/data/cars-page";
import type { CarsFilters } from "@/lib/utils/car-filters";
import { categoryLabels, createCarsHref, parseCarsFilters } from "@/lib/utils/car-filters";

type CarsPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export const metadata: Metadata = {
  alternates: { canonical: "/cars" },
  description: "تصفّح السيارات المتاحة في معرض الأمانة حسب الماركة والسعر وسنة الصنع، مع السعر والممشى لكل سيارة.",
  title: "السيارات المتاحة",
};

function formatNumber(value: string) {
  return Number(value).toLocaleString("en-US");
}

function buildActiveFilters(filters: CarsFilters) {
  const labels: Partial<Record<keyof CarsFilters, string>> = {
    brand: filters.brand && `الماركة: ${filters.brand}`,
    category: filters.category && `الفئة: ${categoryLabels[filters.category]}`,
    fuelType: filters.fuelType && `الوقود: ${filters.fuelType}`,
    maxMileage: filters.maxMileage && `أقصى ممشى: ${formatNumber(filters.maxMileage)}`,
    maxPrice: filters.maxPrice && `أعلى سعر: ${formatNumber(filters.maxPrice)}`,
    maxYear: filters.maxYear && `إلى سنة: ${filters.maxYear}`,
    minPrice: filters.minPrice && `أقل سعر: ${formatNumber(filters.minPrice)}`,
    minYear: filters.minYear && `من سنة: ${filters.minYear}`,
    q: filters.q && `البحث: ${filters.q}`,
    transmission: filters.transmission && `ناقل الحركة: ${filters.transmission}`,
  };

  return Object.entries(labels)
    .filter(([, label]) => label)
    .map(([key, label]) => ({ href: createCarsHref({ ...filters, [key]: "" }), key, label }));
}

export default async function CarsPage({ searchParams }: CarsPageProps) {
  const resolvedSearchParams = await searchParams;
  const filters = parseCarsFilters(resolvedSearchParams);
  const { cars, options } = await getCarsPageData(filters);
  const activeFilters = buildActiveFilters(filters);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-navy-950 text-body-copy">
        <ListingsHero filters={filters} />

        <section className="relative overflow-clip rounded-t-[1.75rem] bg-light-surface pb-12 text-navy-950 md:rounded-t-[3.25rem] md:pt-8">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
              <DesktopFilters filters={filters} options={options} />

              <section aria-label="نتائج السيارات" className="grid min-w-0 grid-cols-1 content-start gap-4 md:gap-6">
                <div className="sticky top-20 z-20 -mx-4 flex items-center gap-2 border-b border-slate-200 bg-light-surface px-4 py-3 md:static md:mx-0 md:border-0 md:p-0">
                  <p aria-live="polite" className="me-auto whitespace-nowrap text-sm font-bold text-slate-700">
                    النتائج: <span dir="ltr">{cars.length.toLocaleString("en-US")}</span>
                  </p>
                  <SortSelect filters={filters} />
                  <MobileFilters filters={filters} options={options} />
                </div>

                {activeFilters.length ? (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-[calc(var(--radius)+0.125rem)] border border-slate-200 bg-white px-4 py-3">
                    <div className="flex flex-wrap gap-2">
                      {activeFilters.map((filter) => (
                        <Link
                          className="inline-flex items-center gap-2 rounded-full bg-red-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                          href={filter.href}
                          key={filter.key}
                        >
                          <span className="sr-only">إزالة فلتر</span>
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
                      <CarCard car={car} className="min-h-0" hideBadge hideBrand key={car.id} />
                    ))}
                  </div>
                ) : (
                  <div className="grid min-h-[320px] place-items-center rounded-[calc(var(--radius)+0.25rem)] border border-dashed border-gray-300 bg-white px-6 text-center">
                    <div className="grid gap-4">
                      <h2 className="font-heading text-2xl font-bold text-navy-950">لا توجد سيارات مطابقة حاليًا</h2>
                      <p className="max-w-md text-sm leading-7 text-slate-600">
                        جرّب كلمة أقصر، أو وسّع مدى السعر والسنة، أو امسح الفلاتر.
                      </p>
                      <div>
                        <Link
                          className="inline-flex items-center justify-center rounded-full bg-red-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                          href="/cars"
                        >
                          امسح الفلاتر
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </section>
            </div>
          </div>
        </section>

        <FinalCtaBand
          buttonLabel="أرسل استفسارك الآن"
          headline={["دعنا نختصر", "عليك وقت", "المقارنة"]}
          hideBadge
          image="/cars/bmw-m4-competition.jpg"
        />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
