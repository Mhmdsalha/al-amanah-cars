import type { Metadata } from "next";
import Link from "next/link";
import { Camera, CircleDollarSign, FileText, MessageCircle } from "lucide-react";
import { SellForm } from "@/components/forms/sell-form";
import { SellYourCarHero } from "@/components/hero/sell-your-car-hero";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { RedDotHeading } from "@/components/shared/red-dot-heading";
import { canSaveSellRequests } from "@/lib/supabase/env";
import { createWhatsAppLink } from "@/lib/utils/whatsapp-link";

export const metadata: Metadata = {
  alternates: { canonical: "/sell-your-car" },
  description: "جهّز صور سيارتك وحالتها وسعرها المتوقع، وأرسلها عبر واتساب لنراجعها ونعود إليك.",
  title: "بيع سيارتك",
};

const steps = [
  {
    icon: Camera,
    title: "جهّز الصور الأساسية",
    description: "الواجهة، الجانبان، الخلفية، المقصورة، والعداد تكفي لبدء مراجعة أولية واضحة.",
  },
  {
    icon: FileText,
    title: "اكتب الحالة بصدق",
    description: "اذكر سنة الصنع، الممشى، حالة الطلاء، وأي ملاحظات أو صيانة حديثة.",
  },
  {
    icon: CircleDollarSign,
    title: "حدّد السعر المتوقع",
    description: "السعر التقريبي يساعدنا على تقييم الملاءمة وتسريع الرد الأولي عليك.",
  },
];

const checklistItems = [
  "الموديل والسنة",
  "الممشى الحالي",
  "صور واضحة",
  "الحالة والصيانة",
  "السعر المتوقع",
];

export default function SellYourCarPage() {
  const whatsappHref = createWhatsAppLink();

  return (
    <>
      <Header />
      <main className="min-h-screen bg-navy-950 text-body-copy">
        <SellYourCarHero formHref={canSaveSellRequests() ? "#sell-form" : "#sell-checklist"} />

        <section className="relative z-10 overflow-hidden rounded-b-[2.25rem] rounded-t-[2.25rem] bg-white py-16 text-navy-950 md:rounded-b-[3.25rem] md:rounded-t-[3.25rem]">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 md:px-8 lg:grid-cols-3">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div className="grid gap-4 rounded-[calc(var(--radius)-0.125rem)] border border-gray-200 bg-light-surface p-6" key={step.title}>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-red-600/12 text-red-600">
                      <Icon aria-hidden="true" size={20} />
                    </span>
                    <span className="text-sm font-bold text-slate-500" dir="ltr">
                      0{index + 1}
                    </span>
                  </div>
                  <div className="grid gap-2">
                    <h2 className="font-heading text-2xl font-bold text-navy-950">{step.title}</h2>
                    <p className="text-sm leading-7 text-slate-700">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {canSaveSellRequests() ? (
          <section className="scroll-mt-20 py-12 md:py-16" id="sell-form">
            <div className="mx-auto max-w-3xl px-4 md:px-8">
              <div className="relative grid gap-6 rounded-[1.75rem] bg-white p-5 text-navy-950 md:p-8">
                <div className="grid gap-2">
                  <h2 className="font-heading text-3xl font-bold">أرسل تفاصيل سيارتك</h2>
                  <p className="text-base leading-8 text-slate-700">نراجعها ونتواصل معك على رقم هاتفك.</p>
                </div>
                <SellForm />
              </div>
            </div>
          </section>
        ) : null}

        <section className="bg-[linear-gradient(180deg,_#0B1220_0%,_#101A2E_100%)] py-16" id="sell-checklist">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 md:px-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="glass-panel grid content-between gap-8 rounded-[calc(var(--radius)+0.25rem)] p-6 text-start md:p-8">
              <div className="grid gap-5">
                <p className="text-sm font-bold text-red-500">الخطوة المختصرة</p>
                <h2 className="max-w-[36rem] font-heading text-4xl font-bold leading-[1.15] text-white md:text-6xl">
                  أرسل الأساسيات،
                  <span className="block text-body-copy/72">ونرجعلك بالقرار.</span>
                </h2>
                <p className="max-w-2xl text-base leading-8 text-body-copy/76">
                  لا نحتاج ملف طويل. خمس نقاط واضحة تكفي لنبدأ تقييم السيارة ونحدد الخطوة التالية.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-red-soft transition hover:bg-red-700"
                  href={whatsappHref}
                  rel="noreferrer"
                  target="_blank"
                >
                  <MessageCircle aria-hidden="true" size={18} />
                  أرسل عبر واتساب
                </Link>
                <Link className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/12 bg-white/5 px-5 py-3 text-sm font-bold text-body-copy transition hover:bg-white/10" href="/about">
                  قبل ما ترسل
                </Link>
              </div>
            </div>

            <div className="glass-panel grid gap-5 rounded-[calc(var(--radius)+0.25rem)] p-6 text-start md:p-8">
              <div className="flex items-end justify-between gap-4 border-b border-white/10 pb-5">
                <div className="grid gap-2">
                  <p className="text-sm font-bold text-red-500">الصافي</p>
                  <h3 className="font-heading text-3xl font-bold text-white md:text-4xl">أرسل هذه فقط</h3>
                </div>
                <span className="text-5xl font-bold text-white/10" dir="ltr">05</span>
              </div>

              <div className="grid gap-1">
                {checklistItems.map((item, index) => (
                  <div className="grid grid-cols-[3rem_1fr] items-center gap-4 border-b border-white/10 py-4 last:border-b-0" key={item}>
                    <span className="text-sm font-bold text-red-500" dir="ltr">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-lg font-bold text-white">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
