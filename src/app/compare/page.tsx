import type { Metadata } from "next";
import Link from "next/link";
import { AddCarSelect } from "@/components/compare/add-car-select";
import { CompareTable } from "@/components/compare/compare-table";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { getCarsByIds, getInventory } from "@/lib/data/inventory";
import { maxComparedCars, parseCompareIds } from "@/lib/utils/compare";
import { formatPrice } from "@/lib/utils/format-price";

type ComparePageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const maxListedCars = 200;

export const metadata: Metadata = {
  alternates: { canonical: "/compare" },
  description: "قارن بين سيارتين أو ثلاث من معرض الأمانة حسب السعر وسنة الصنع والممشى والمواصفات.",
  title: "مقارنة السيارات",
};

export default async function ComparePage({ searchParams }: ComparePageProps) {
  const [cars, inventory] = await Promise.all([
    getCarsByIds(parseCompareIds((await searchParams).cars)),
    getInventory(maxListedCars),
  ]);
  const comparedCars = cars ?? [];
  const carIds = comparedCars.map((car) => car.id);
  const options = inventory
    .filter((car) => !carIds.includes(car.id))
    .map((car) => ({ id: car.id, label: `${car.title} ${car.year} - ${formatPrice(car.price)}` }));

  return (
    <>
      <Header />
      <main className="min-h-screen bg-navy-950 pt-8 text-body-copy md:pt-12">
        <div className="mx-auto grid max-w-7xl gap-2 px-4 pb-8 md:px-8 md:pb-12">
          <h1 className="font-heading text-4xl font-bold leading-tight text-white md:text-5xl">مقارنة السيارات</h1>
          <p className="text-base leading-8 text-body-copy/76">
            اختر لحد {maxComparedCars} سيارات، وشوف الفرق بينها. تقدر ترسل رابط الصفحة لأي شخص.
          </p>
        </div>
        <section className="min-h-[60vh] rounded-t-[1.75rem] bg-white pb-16 pt-8 text-navy-950 md:rounded-t-[3.25rem] md:pt-12">
          <div className="mx-auto grid max-w-5xl gap-8 px-4 md:px-8">
            {comparedCars.length < maxComparedCars && options.length ? (
              <AddCarSelect carIds={carIds} options={options} />
            ) : null}
            {comparedCars.length ? (
              <CompareTable cars={comparedCars} />
            ) : (
              <p className="text-base leading-8 text-slate-700">
                أو اختر من السيارات التي حفظتها في{" "}
                <Link className="font-bold text-red-700 underline underline-offset-4" href="/favorites">
                  المفضلة
                </Link>
                .
              </p>
            )}
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
