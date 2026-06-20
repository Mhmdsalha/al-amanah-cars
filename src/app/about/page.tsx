import Link from "next/link";
import { Clock3, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { AboutHero } from "@/components/hero/about-hero";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { RedDotHeading } from "@/components/shared/red-dot-heading";
import { getHomepageData } from "@/lib/data/homepage";
import { showroomInfo } from "@/lib/site";
import { createWhatsAppLink } from "@/lib/utils/whatsapp-link";

const commitments = [
  "اختيار سيارات قابلة للشرح بوضوح قبل الزيارة.",
  "عرض السعر والمعلومات الأساسية بدون مبالغة أو تشتيت.",
  "الإجابة بسرعة عندما يحتاج العميل صورة إضافية أو تفاصيل محددة.",
];

export default async function AboutPage() {
  const homepageData = await getHomepageData();
  const heroImage =
    homepageData.featuredCars[1]?.images[0] ??
    homepageData.newArrivals[0]?.images[0] ??
    homepageData.categories[0]?.image;
  const whatsappHref = createWhatsAppLink();
  const contactCards = [
    { icon: MapPin, label: "العنوان", value: showroomInfo.address },
    { icon: Clock3, label: "ساعات العمل", value: showroomInfo.hours },
    { icon: MessageCircle, label: "واتساب", value: showroomInfo.phoneDisplay },
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-navy-950 text-body-copy">
        <AboutHero image={heroImage} />

        <section className="bg-white py-16 text-navy-950">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 md:px-8 lg:grid-cols-[1fr_0.92fr]">
            <div className="grid gap-6">
              <RedDotHeading
                badge="كيف نعمل"
                description="الفكرة بسيطة: بدل أن يضيع الزائر بين عشرات البطاقات المتشابهة، نعطيه تجربة تساعده على الفرز، المقارنة، والسؤال الصحيح من أول مرة."
                descriptionClassName="text-slate-700"
                title="الوضوح قبل الإقناع"
                titleClassName="text-4xl text-navy-950 md:text-5xl"
              />

              <div className="grid gap-4">
                {commitments.map((item) => (
                  <div className="flex items-start gap-3 rounded-[calc(var(--radius)-0.125rem)] border border-gray-200 bg-light-surface px-4 py-4" key={item}>
                    <span className="mt-1 inline-flex h-10 w-10 items-center justify-center rounded-full bg-red-600/12 text-red-600">
                      <ShieldCheck aria-hidden="true" size={18} />
                    </span>
                    <p className="text-sm leading-7 text-slate-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4">
              {homepageData.stats.map((stat) => (
                <div className="rounded-[calc(var(--radius)-0.125rem)] border border-gray-200 bg-white px-5 py-5 shadow-sm" key={stat.label}>
                  <p className="text-sm font-bold text-red-600">{stat.label}</p>
                  <p className="mt-2 text-3xl font-bold text-navy-950" dir="ltr">
                    {stat.value.toLocaleString("en-US")}
                    {stat.suffix ?? ""}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[linear-gradient(180deg,_#0B1220_0%,_#101A2E_100%)] py-16">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 md:px-8 lg:grid-cols-[1fr_0.9fr]">
            <div className="glass-panel grid gap-5 rounded-[calc(var(--radius)+0.25rem)] p-6">
              <RedDotHeading
                badge="تواصل معنا"
                description="إذا كانت لديك سيارة محددة في بالك أو تريد مقارنة بين خيارين، ابدأ بالمعلومة التي تهمك وسنرد عليك مباشرة."
                title="نقطة البداية الأقرب"
                titleClassName="text-3xl md:text-4xl"
              />

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-red-soft transition hover:bg-red-700"
                  href={whatsappHref !== "#" ? whatsappHref : "/cars"}
                  rel={whatsappHref !== "#" ? "noreferrer" : undefined}
                  target={whatsappHref !== "#" ? "_blank" : undefined}
                >
                  ابدأ محادثة الآن
                </Link>
                <Link className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/12 bg-white/5 px-5 py-3 text-sm font-bold text-body-copy transition hover:bg-white/10" href="/cars">
                  تصفّح المخزون
                </Link>
              </div>
            </div>

            <div className="grid gap-4">
              {contactCards.map((item) => {
                const Icon = item.icon;

                return (
                  <div className="glass-panel flex items-start gap-4 rounded-[calc(var(--radius)-0.125rem)] p-5" key={item.label}>
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white">
                      <Icon aria-hidden="true" size={18} />
                    </span>
                    <div className="grid gap-1 text-start">
                      <p className="text-sm font-bold text-red-600">{item.label}</p>
                      <p className="text-sm leading-7 text-body-copy/76">{item.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
