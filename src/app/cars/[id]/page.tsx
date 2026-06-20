import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CalendarDays, CircleGauge, Fuel, MessageCircle, Palette, ShieldCheck, Sparkles } from "lucide-react";
import { CarCard } from "@/components/cars/car-card";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { Button } from "@/components/ui/button";
import { getCarById, getRelatedCars } from "@/lib/data/inventory";
import { formatPrice } from "@/lib/utils/format-price";
import { createWhatsAppLink } from "@/lib/utils/whatsapp-link";

type CarDetailPageProps = {
  params: Promise<{ id: string }>;
};

function SpecChip({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="rounded-[calc(var(--radius)-0.25rem)] border border-white/10 px-4 py-3">
      <p className="text-xs font-bold text-body-copy/54">{label}</p>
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
  const car = await getCarById(id);

  if (!car) {
    notFound();
  }

  const relatedCars = await getRelatedCars(car, 4);
  const whatsappHref = createWhatsAppLink(car.title);
  const inquiryHref = whatsappHref === "#" ? "/about" : whatsappHref;
  const primaryImage = car.images[0];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-navy-950 text-body-copy">
        <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(220,38,38,0.2),_transparent_22rem),linear-gradient(180deg,_#0B1220_0%,_#101A2E_100%)] px-4 pb-12 pt-8 md:px-8 md:pb-16">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.18fr_0.82fr]">
            <div className="grid gap-5">
              <div className="flex flex-wrap items-center gap-2 text-sm font-bold text-body-copy/62">
                <Link className="transition hover:text-white" href="/cars">السيارات</Link>
                <span aria-hidden="true">/</span>
                <span className="text-white">{car.title}</span>
              </div>

              <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/5 p-3 shadow-glass-soft">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] bg-navy-900 md:aspect-[16/9]">
                  {primaryImage ? (
                    <Image
                      alt={car.title}
                      className="object-cover"
                      fill
                      priority
                      sizes="(min-width: 1024px) 58vw, 100vw"
                      src={primaryImage}
                    />
                  ) : (
                    <div className="grid h-full place-items-center text-sm font-bold text-body-copy/54">
                      صورة السيارة
                    </div>
                  )}
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(11,18,32,0.08)_0%,_rgba(11,18,32,0.68)_100%)]" />
                  <div className="absolute bottom-5 right-5 rounded-full border border-white/12 bg-navy-950/72 px-4 py-2 text-sm font-bold text-body-copy backdrop-blur">
                    {car.brand}
                  </div>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="glass-panel rounded-[calc(var(--radius)-0.125rem)] p-4">
                  <CircleGauge aria-hidden="true" className="mb-3 text-red-500" size={20} />
                  <p className="text-sm font-bold text-body-copy/58">الممشى</p>
                  <p className="mt-1 text-xl font-bold text-white" dir="ltr">
                    {car.mileage.toLocaleString("en-US")} كم
                  </p>
                </div>
                <div className="glass-panel rounded-[calc(var(--radius)-0.125rem)] p-4">
                  <CalendarDays aria-hidden="true" className="mb-3 text-red-500" size={20} />
                  <p className="text-sm font-bold text-body-copy/58">سنة الصنع</p>
                  <p className="mt-1 text-xl font-bold text-white" dir="ltr">
                    {car.year}
                  </p>
                </div>
                <div className="glass-panel rounded-[calc(var(--radius)-0.125rem)] p-4">
                  <Sparkles aria-hidden="true" className="mb-3 text-red-500" size={20} />
                  <p className="text-sm font-bold text-body-copy/58">الحالة</p>
                  <p className="mt-1 text-xl font-bold text-white">{car.condition}</p>
                </div>
              </div>
            </div>

            <aside className="glass-panel self-start rounded-[calc(var(--radius)+0.5rem)] p-6 lg:sticky lg:top-28">
              <div className="grid gap-6">
                <div className="grid gap-3 border-b border-white/10 pb-5 text-start">
                  <p className="text-sm font-bold text-red-500">{car.brand}</p>
                  <h1 className="font-heading text-4xl font-bold leading-tight text-white md:text-5xl">{car.title}</h1>
                  <p className="max-w-md text-sm leading-7 text-body-copy/70">
                    {car.description || "سيارة مختارة بعناية ضمن مخزون الأمانة، مع معلومات واضحة تساعدك قبل التواصل أو الزيارة."}
                  </p>
                  <p className="pt-1 text-4xl font-bold text-white" dir="ltr">
                    {formatPrice(car.price)}
                  </p>
                </div>

                <div className="grid gap-3">
                  <Button asChild className="w-full rounded-full">
                    <Link href={inquiryHref} rel={whatsappHref === "#" ? undefined : "noreferrer"} target={whatsappHref === "#" ? undefined : "_blank"}>
                      <MessageCircle aria-hidden="true" size={18} />
                      استفسر عبر واتساب
                    </Link>
                  </Button>
                  <Button asChild className="w-full rounded-full" variant="outline">
                    <Link href="/cars">
                      العودة إلى المخزون
                      <ArrowUpRight aria-hidden="true" className="rtl:[transform:scaleX(-1)]" size={18} />
                    </Link>
                  </Button>
                </div>

                <div className="grid gap-3">
                  <h2 className="font-heading text-2xl font-bold text-white">المواصفات السريعة</h2>
                  <div className="grid gap-3 sm:grid-cols-2">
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
                  <CarCard car={relatedCar} hideBadge imageAspect="tall" key={relatedCar.id} />
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
