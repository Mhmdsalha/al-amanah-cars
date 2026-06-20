"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CarCard } from "@/components/cars/car-card";
import { Reveal } from "@/components/home/reveal";
import { SectionHeading } from "@/components/home/section-heading";
import type { Car } from "@/lib/types/car";

type NewArrivalsSectionProps = {
  badge?: string;
  cars: Car[];
  compact?: boolean;
  description?: string;
  hideCardBadge?: boolean;
  hideCardBrand?: boolean;
  imageAspect?: "standard" | "tall";
  title?: string;
};

export function NewArrivalsSection({
  badge = "جديد في المعرض",
  cars,
  compact = false,
  description = "سيارات وصلت حديثًا وتم تجهيزها للعرض السريع مع صور أوضح وتفاصيل أدق.",
  hideCardBadge = false,
  hideCardBrand = false,
  imageAspect = "standard",
  title = "وصل حديثًا",
}: NewArrivalsSectionProps) {
  const railRef = useRef<HTMLDivElement>(null);

  if (!cars.length) {
    return null;
  }

  function move(direction: 1 | -1) {
    const rail = railRef.current;

    if (!rail) {
      return;
    }

    rail.scrollBy({
      behavior: "smooth",
      left: direction * rail.clientWidth * 0.82,
    });
  }

  return (
    <section className={compact ? "bg-navy-900 py-14 md:py-16" : "bg-navy-900 py-20"}>
      <div className={compact ? "mx-auto grid max-w-7xl gap-6 px-4 md:px-8" : "mx-auto grid max-w-7xl gap-8 px-4 md:px-8"}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Reveal>
            <SectionHeading
              badge={badge}
              description={description}
              title={title}
            />
          </Reveal>

          <div className="flex items-center gap-3">
            <button
              aria-label="العناصر السابقة"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10"
              onClick={() => move(1)}
              type="button"
            >
              <ArrowRight aria-hidden="true" className="rtl:[transform:scaleX(-1)]" size={17} />
            </button>
            <button
              aria-label="العناصر التالية"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10"
              onClick={() => move(-1)}
              type="button"
            >
              <ArrowLeft aria-hidden="true" className="rtl:[transform:scaleX(-1)]" size={17} />
            </button>

            <Link
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm font-bold text-body-copy transition hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
              href="/cars"
            >
              عرض كل السيارات
              <ArrowLeft aria-hidden="true" className="rtl:[transform:scaleX(-1)]" size={16} />
            </Link>
          </div>
        </div>

        <Reveal className="min-w-0">
          <div
            className={
              compact
                ? "relative min-w-0 max-w-full overflow-hidden rounded-[1.7rem] border border-white/10 bg-white/[0.03] p-2"
                : "relative min-w-0 max-w-full overflow-hidden rounded-[2.1rem] border border-white/10 bg-white/[0.03] p-3"
            }
          >
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-navy-900 to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-navy-900 to-transparent" />

            <div className="no-scrollbar min-w-0 w-full overflow-x-auto px-3 pb-2 md:px-4" dir="rtl" ref={railRef}>
              <div className={compact ? "flex min-w-full gap-4" : "flex min-w-full gap-5"}>
                {cars.map((car) => (
                  <div
                    className={
                      compact
                        ? "min-w-0 shrink-0 basis-[80%] sm:basis-[calc((100%_-_1.25rem)/2)] xl:basis-[calc((100%_-_3rem)/4.5)]"
                        : "min-w-0 shrink-0 basis-[84%] sm:basis-[calc((100%_-_1.25rem)/2)] xl:basis-[calc((100%_-_3.75rem)/4)]"
                    }
                    dir="rtl"
                    key={car.id}
                  >
                    <CarCard
                      car={car}
                      className={compact ? "min-h-[27rem]" : "min-h-[31rem]"}
                      hideBadge={hideCardBadge}
                      hideBrand={hideCardBrand}
                      imageAspect={imageAspect}
                      size={compact ? "compact" : "default"}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
