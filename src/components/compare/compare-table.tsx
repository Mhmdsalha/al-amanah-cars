import Image from "next/image";
import Link from "next/link";
import { MessageCircle, X } from "lucide-react";
import type { Car } from "@/lib/types/car";
import { categoryLabels } from "@/lib/utils/car-filters";
import { createCompareHref, getAdvantage } from "@/lib/utils/compare";
import { formatPrice } from "@/lib/utils/format-price";
import { createWhatsAppLink } from "@/lib/utils/whatsapp-link";

const rows: Array<{ advantage?: "mileage" | "price" | "year"; label: string; getValue: (car: Car) => string }> = [
  { advantage: "price", getValue: (car) => formatPrice(car.price), label: "السعر" },
  { advantage: "year", getValue: (car) => String(car.year), label: "سنة الصنع" },
  { advantage: "mileage", getValue: (car) => `${car.mileage.toLocaleString("en-US")} كم`, label: "الممشى" },
  { getValue: (car) => car.fuel_type, label: "الوقود" },
  { getValue: (car) => car.transmission, label: "ناقل الحركة" },
  { getValue: (car) => car.condition, label: "الحالة" },
  { getValue: (car) => car.color, label: "اللون" },
  { getValue: (car) => categoryLabels[car.category], label: "الفئة" },
];

const cellClassName = "px-1.5 align-top sm:px-4";

export function CompareTable({ cars }: { cars: Car[] }) {
  const carIds = cars.map((car) => car.id);

  return (
    <table className="w-full table-fixed border-collapse text-center">
      <caption className="sr-only">مقارنة بين {cars.map((car) => car.title).join(" و")}</caption>
      <thead>
        <tr>
          {cars.map((car) => (
            <th className={`${cellClassName} pb-5 font-normal`} key={car.id} scope="col">
              <div className="relative">
                <Link
                  className="grid gap-3 rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600"
                  href={`/cars/${car.id}`}
                >
                  <span className="relative block aspect-[4/3] overflow-hidden sm:aspect-[2/1] rounded-2xl bg-slate-200">
                    {car.images[0] ? (
                      <Image alt="" className="object-cover" fill sizes="(min-width: 1024px) 26rem, 50vw" src={car.images[0]} />
                    ) : null}
                  </span>
                  <span className="font-heading text-sm font-bold leading-6 sm:text-xl sm:leading-8">{car.title}</span>
                </Link>
                <Link
                  aria-label={`إزالة ${car.title} من المقارنة`}
                  className="absolute left-1 top-1 inline-flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-600 sm:left-2 sm:top-2"
                  href={createCompareHref(carIds.filter((id) => id !== car.id))}
                  scroll={false}
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-navy-950 shadow-lg">
                    <X aria-hidden="true" size={18} />
                  </span>
                </Link>
              </div>
            </th>
          ))}
        </tr>
      </thead>
      {rows.map((row) => (
        <tbody className="border-t border-slate-200" key={row.label}>
          <tr>
            <th className="pt-4 text-xs font-bold text-slate-600 sm:text-sm" colSpan={cars.length} scope="rowgroup">
              {row.label}
            </th>
          </tr>
          <tr>
            {cars.map((car) => {
              const advantage = row.advantage ? getAdvantage(row.advantage, car, cars) : null;

              return (
                <td className={`${cellClassName} pb-4 pt-1`} key={car.id}>
                  <span className="block break-words text-base font-bold leading-7 sm:text-lg">{row.getValue(car)}</span>
                  {advantage ? (
                    <span className="mt-1 inline-block rounded-full bg-green-100 px-2.5 py-1 text-xs font-bold text-green-900">
                      {advantage}
                    </span>
                  ) : null}
                </td>
              );
            })}
          </tr>
        </tbody>
      ))}
      <tfoot className="border-t border-slate-200">
        <tr>
          {cars.map((car) => (
            <td className={`${cellClassName} pt-5`} key={car.id}>
              <a
                aria-label={`استفسار واتساب عن ${car.title}`}
                className="inline-flex min-h-11 w-full max-w-56 items-center justify-center gap-2 rounded-full bg-red-600 px-2 text-sm font-bold text-white transition hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                href={createWhatsAppLink(car.title)}
                rel="noreferrer"
                target="_blank"
              >
                <MessageCircle aria-hidden="true" className="hidden sm:block" size={18} />
                استفسر
              </a>
            </td>
          ))}
        </tr>
      </tfoot>
    </table>
  );
}
