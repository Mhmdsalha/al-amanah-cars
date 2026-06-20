import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/home/reveal";
import { SectionHeading } from "@/components/home/section-heading";
import type { Car } from "@/lib/types/car";
import { formatPrice } from "@/lib/utils/format-price";

type FeaturedVehiclesSectionProps = {
  cars: Car[];
};

function CarMetaLine({ car }: { car: Car }) {
  return (
    <p className="text-sm leading-7 text-body-copy/72">
      <span dir="ltr">{car.year}</span>
      <span aria-hidden="true"> / </span>
      <span dir="ltr">{car.mileage.toLocaleString("en-US")}</span>
      <span> كم</span>
      <span aria-hidden="true"> / </span>
      <span>{car.fuel_type}</span>
    </p>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-5 border-b border-white/10 py-3 last:border-b-0">
      <dt className="text-sm font-medium text-body-copy/62">{label}</dt>
      <dd className="whitespace-nowrap text-lg font-bold text-white" dir="ltr">
        {value}
      </dd>
    </div>
  );
}

function CarTitle({ children, size = "md" }: { children: string; size?: "lg" | "md" }) {
  const sizeClass =
    size === "lg"
      ? "text-4xl leading-[1.22] md:text-5xl md:leading-[1.2]"
      : "text-2xl leading-[1.28]";

  return (
    <h3 className={`line-clamp-2 break-words font-heading font-bold text-white ${sizeClass}`}>
      {children}
    </h3>
  );
}

export function FeaturedVehiclesSection({ cars }: FeaturedVehiclesSectionProps) {
  const featuredCars = cars.slice(0, 5);
  const [primaryCar, ...secondaryCars] = featuredCars;

  if (!primaryCar) {
    return null;
  }

  return (
    <section
      className="bg-[radial-gradient(circle_at_18%_10%,_rgba(220,38,38,0.13),_transparent_18rem),linear-gradient(180deg,_#0B1220_0%,_#101A2E_100%)] py-20"
      id="showcase"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-4 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Reveal>
            <SectionHeading
              badge="مختارات المعرض"
              description="موديلات جاهزة للمعاينة مع سعر وممشى واضحين."
              title="السيارات المميزة"
            />
          </Reveal>

          <Link
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm font-bold text-body-copy transition hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
            href="/cars"
          >
            تصفح المخزون الكامل
            <ArrowUpRight aria-hidden="true" className="rtl:[transform:scaleX(-1)]" size={16} />
          </Link>
        </div>

        <div className="grid gap-5">
          <Reveal>
            <Link
              className="group grid overflow-hidden rounded-[2.3rem] border border-white/10 bg-navy-900/88 text-start shadow-glass-soft transition duration-500 hover:-translate-y-1 hover:shadow-red-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 motion-reduce:hover:translate-y-0 lg:grid-cols-[minmax(0,1.2fr)_minmax(21rem,0.8fr)]"
              href={`/cars/${primaryCar.id}`}
            >
              <div className="relative min-h-[25rem] overflow-hidden lg:min-h-[35rem]">
                <Image
                  alt={primaryCar.title}
                  className="object-cover transition duration-700 ease-out group-hover:scale-105 motion-reduce:group-hover:scale-100"
                  fill
                  priority
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  src={primaryCar.images[0]}
                />
                <div className="absolute inset-0 bg-[linear-gradient(90deg,_rgba(11,18,32,0.03)_0%,_rgba(11,18,32,0.12)_62%,_rgba(11,18,32,0.58)_100%)]" />
              </div>

              <div className="grid content-between gap-7 p-6 md:p-8">
                <div className="grid gap-5">
                  <p className="text-sm font-bold text-red-600">{primaryCar.brand}</p>
                  <CarTitle size="lg">{primaryCar.title}</CarTitle>
                  {primaryCar.description ? (
                    <p className="max-w-[31rem] text-sm leading-8 text-body-copy/74">
                      {primaryCar.description}
                    </p>
                  ) : null}
                </div>

                <div className="grid gap-5">
                  <dl className="grid rounded-[1.4rem] border border-white/10 bg-navy-950/38 px-5 py-2">
                    <DetailRow label="السعر" value={formatPrice(primaryCar.price)} />
                    <DetailRow label="الموديل" value={String(primaryCar.year)} />
                    <DetailRow label="الممشى" value={`${primaryCar.mileage.toLocaleString("en-US")} كم`} />
                  </dl>

                  <span className="inline-flex items-center gap-2 text-sm font-bold text-white transition group-hover:text-red-500">
                    عرض تفاصيل السيارة
                    <ArrowUpRight aria-hidden="true" className="rtl:[transform:scaleX(-1)]" size={17} />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {secondaryCars.map((car, index) => (
              <Reveal delayMs={(index + 1) * 70} key={car.id}>
                <Link
                  className="group grid h-full overflow-hidden rounded-[1.8rem] border border-white/10 bg-navy-900/82 text-start transition duration-300 hover:-translate-y-1 hover:bg-navy-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 motion-reduce:hover:translate-y-0"
                  href={`/cars/${car.id}`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-navy-950">
                    <Image
                      alt={car.title}
                      className="object-cover transition duration-700 ease-out group-hover:scale-105 motion-reduce:group-hover:scale-100"
                      fill
                      sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
                      src={car.images[0]}
                    />
                  </div>

                  <div className="grid min-h-[14.5rem] content-between gap-5 p-5">
                    <div className="grid gap-3">
                      <p className="text-sm font-bold text-red-600">{car.brand}</p>
                      <CarTitle>{car.title}</CarTitle>
                      <CarMetaLine car={car} />
                    </div>

                    <div className="flex items-end justify-between gap-4 border-t border-white/10 pt-4">
                      <p className="whitespace-nowrap text-xl font-bold text-red-600" dir="ltr">
                        {formatPrice(car.price)}
                      </p>
                      <span className="inline-flex items-center gap-2 text-sm font-bold text-body-copy transition group-hover:text-white">
                        التفاصيل
                        <ArrowUpRight aria-hidden="true" className="rtl:[transform:scaleX(-1)]" size={16} />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
