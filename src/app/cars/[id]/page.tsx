import { cache } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Columns3, Fuel, MessageCircle, Palette, Phone, ShieldCheck } from "lucide-react";
import { CarCard } from "@/components/cars/car-card";
import { CarGallery } from "@/components/cars/car-gallery";
import { FavoriteButton } from "@/components/favorites/favorite-button";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getCarById, getRelatedCars } from "@/lib/data/inventory";
import { showroomInfo, siteUrl } from "@/lib/site";
import type { Car } from "@/lib/types/car";
import { createCompareHref } from "@/lib/utils/compare";
import { formatPrice } from "@/lib/utils/format-price";
import { createWhatsAppLink } from "@/lib/utils/whatsapp-link";

type CarDetailPageProps = {
  params: Promise<{ id: string }>;
};

const loadCar = cache(getCarById);

export async function generateMetadata({ params }: CarDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const car = await loadCar(id);

  if (!car) {
    return {};
  }

  const title = `${car.title} ${car.year}`;
  const description = `${title} بسعر ${formatPrice(car.price)}، ممشى ${car.mileage.toLocaleString("en-US")} كم، ${car.fuel_type}. ${car.description ?? ""}`.trim();

  return {
    alternates: { canonical: `/cars/${car.id}` },
    description,
    openGraph: { description, images: car.images.slice(0, 1), title },
    title,
  };
}

function buildStructuredData(car: Car) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Car",
    brand: { "@type": "Brand", name: car.brand },
    color: car.color,
    description: car.description ?? undefined,
    fuelType: car.fuel_type,
    image: car.images.map((image) => new URL(image, siteUrl).toString()),
    itemCondition: "https://schema.org/UsedCondition",
    mileageFromOdometer: { "@type": "QuantitativeValue", unitCode: "KMT", value: car.mileage },
    name: car.title,
    offers: {
      "@type": "Offer",
      availability: `https://schema.org/${car.status === "reserved" ? "Reserved" : "InStock"}`,
      price: car.price,
      priceCurrency: "JOD",
      url: `${siteUrl}/cars/${car.id}`,
    },
    vehicleModelDate: String(car.year),
    vehicleTransmission: car.transmission,
  };

  // Escaping "<" keeps car text from closing the script tag.
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function SpecChip({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="rounded-[calc(var(--radius)-0.25rem)] border border-white/10 px-4 py-3">
      <p className="text-xs font-bold text-body-copy/70">{label}</p>
      <p className="mt-2 text-base font-bold text-white">{value}</p>
    </div>
  );
}

function DetailLine({ icon: Icon, text }: { icon: typeof Fuel; text: string }) {
  return (
    <div className="flex items-start gap-3 rounded-[calc(var(--radius)-0.25rem)] border border-slate-200 bg-white px-4 py-4">
      <Icon aria-hidden="true" className="mt-1 shrink-0 text-red-600" size={18} />
      <p className="text-sm leading-7 text-slate-700">{text}</p>
    </div>
  );
}

export default async function CarDetailPage({ params }: CarDetailPageProps) {
  const { id } = await params;
  const car = await loadCar(id);

  if (!car) {
    notFound();
  }

  const relatedCars = await getRelatedCars(car, 4);
  const whatsappHref = createWhatsAppLink(car.title);

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: buildStructuredData(car) }} type="application/ld+json" />
      <Header />
      <main className="min-h-screen bg-navy-950 text-body-copy">
        <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(220,38,38,0.2),_transparent_22rem),linear-gradient(180deg,_#0B1220_0%,_#101A2E_100%)] px-4 pb-12 pt-5 md:px-8 md:pt-8 md:pb-16">
          <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[minmax(0,1.18fr)_minmax(0,0.82fr)] lg:gap-8">
            <div className="grid min-w-0 content-start gap-4">
              <div className="flex flex-wrap items-center gap-2 text-sm font-bold text-body-copy/70">
                <Link className="transition hover:text-white" href="/cars">السيارات</Link>
                <span aria-hidden="true">/</span>
                <span className="text-white">{car.title}</span>
              </div>

              <CarGallery images={car.images} title={car.title} />
            </div>

            <aside className="glass-panel self-start rounded-[calc(var(--radius)+0.5rem)] p-6 lg:sticky lg:top-28">
              <div className="grid gap-6">
                <div className="grid gap-3 border-b border-white/10 pb-5 text-start">
                  {car.status === "reserved" ? (
                    <Badge className="w-fit px-4 py-2 text-sm" variant="featured">
                      محجوزة حاليًا
                    </Badge>
                  ) : null}
                  <h1 className="font-heading text-3xl font-bold leading-[1.35] text-white md:text-4xl">{car.title}</h1>
                  <p className="whitespace-nowrap text-start text-3xl font-bold text-white md:text-4xl">
                    <span dir="ltr">{formatPrice(car.price)}</span>
                  </p>
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <FavoriteButton carId={car.id} carTitle={car.title} hasText />
                    <Button asChild className="rounded-full" variant="outline">
                      <Link href={createCompareHref([car.id])}>
                        <Columns3 aria-hidden="true" size={20} />
                        قارنها
                      </Link>
                    </Button>
                  </div>
                </div>

                <div className="hidden gap-3 lg:grid">
                  <Button asChild className="w-full rounded-full">
                    <a href={whatsappHref} rel="noreferrer" target="_blank">
                      <MessageCircle aria-hidden="true" size={18} />
                      استفسر عبر واتساب
                    </a>
                  </Button>
                  <Button asChild className="w-full rounded-full" variant="outline">
                    <a href={showroomInfo.phoneHref}>
                      <Phone aria-hidden="true" size={18} />
                      {showroomInfo.phoneDisplay}
                    </a>
                  </Button>
                </div>

                <div className="grid gap-3">
                  <h2 className="font-heading text-2xl font-bold text-white">المواصفات السريعة</h2>
                  <div className="grid grid-cols-2 gap-3">
                    <SpecChip label="الوقود" value={car.fuel_type} />
                    <SpecChip label="الناقل" value={car.transmission} />
                    <SpecChip label="اللون" value={car.color} />
                    <SpecChip label="الحالة" value={car.condition} />
                    <SpecChip
                      label="السنة"
                      value={
                        <span dir="ltr" className="inline-block">
                          {car.year}
                        </span>
                      }
                    />
                    <SpecChip
                      label="الممشى"
                      value={
                        <span dir="ltr" className="inline-block">
                          {car.mileage.toLocaleString("en-US")} كم
                        </span>
                      }
                    />
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section className="relative z-10 overflow-hidden rounded-b-[2.25rem] rounded-t-[2.25rem] bg-white py-16 text-navy-950 md:rounded-b-[3.25rem] md:rounded-t-[3.25rem]">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 md:px-8 lg:grid-cols-[1fr_0.9fr]">
            <div className="grid content-start gap-4 rounded-[calc(var(--radius)+0.25rem)] bg-light-surface p-6">
              <p className="text-sm font-bold text-red-600">الصافي قبل المعاينة</p>
              <h2 className="font-heading text-3xl font-bold leading-tight text-navy-950">وصف السيارة</h2>
              <p className="text-base leading-8 text-slate-700">
                {car.description || "هذه السيارة معروضة ضمن مخزون مختار بعناية، مع تركيز على المعلومات الأساسية التي يحتاجها المشتري قبل الاتصال أو الزيارة."}
              </p>
            </div>

            <div className="grid content-start gap-4">
              <p className="text-sm font-bold text-red-600">جاهزية القرار</p>
              <h2 className="font-heading text-3xl font-bold leading-tight text-navy-950">ما الذي تراجعه بسرعة</h2>
              <div className="grid gap-3">
                <DetailLine icon={Fuel} text="نوع الوقود والناقل والحالة الأساسية ظاهرة بوضوح قبل التواصل." />
                <DetailLine icon={Palette} text="اللون والحالة العامة يساعدانك على اتخاذ قرار أولي قبل الزيارة." />
                <DetailLine icon={ShieldCheck} text="إذا احتجت صورا إضافية أو تفاصيل أدق، أسرع طريق هو واتساب مباشرة." />
              </div>
            </div>
          </div>
        </section>

        {relatedCars.length ? (
          <section className="bg-[linear-gradient(180deg,_#0B1220_0%,_#101A2E_100%)] py-16">
            <div className="mx-auto grid max-w-7xl gap-8 px-4 md:px-8">
              <div className="grid gap-2 text-start">
                <p className="text-sm font-bold text-red-500">اقتراحات قريبة</p>
                <h2 className="font-heading text-3xl font-bold text-white">سيارات قد تناسبك أيضا</h2>
              </div>

              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                {relatedCars.map((relatedCar) => (
                  <CarCard car={relatedCar} className="min-h-0" hideBadge key={relatedCar.id} />
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </main>
      <div className="bg-navy-950 pb-20 lg:pb-0">
        <Footer />
      </div>
      <WhatsAppButton carTitle={car.title} className="hidden lg:inline-flex" />
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-white/10 bg-navy-950 px-4 py-3 lg:hidden">
        <p className="me-auto whitespace-nowrap text-lg font-bold text-white" dir="ltr">
          {formatPrice(car.price)}
        </p>
        <a
          aria-label="اتصل بالمعرض"
          className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 text-white"
          href={showroomInfo.phoneHref}
        >
          <Phone aria-hidden="true" size={20} />
        </a>
        <Button asChild className="min-h-12 rounded-full px-5">
          <a href={whatsappHref} rel="noreferrer" target="_blank">
            <MessageCircle aria-hidden="true" size={18} />
            استفسر الآن
          </a>
        </Button>
      </div>
    </>
  );
}
