import type { Metadata } from "next";
import { EstimateForm } from "@/components/estimate/estimate-form";
import { HeroShell, getHeroEnterStyle } from "@/components/hero/hero-primitives";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { referenceModels } from "@/lib/estimate/references";

export const metadata: Metadata = {
  alternates: { canonical: "/estimate" },
  description: "اكتب موديل سيارتك وسنتها وممشاها وحالتها، وشوف نطاق سعر تقريبي مقارنة بسيارات مشابهة.",
  title: "تقدير سعر السيارة",
};

export default function EstimatePage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-navy-950 text-body-copy">
        <HeroShell className="bg-[linear-gradient(180deg,_#0B1220_0%,_#101A2E_100%)] pb-10 pt-8 md:pb-14 md:pt-12">
          <div className="grid gap-3 text-start">
            <h1 className="hero-enter font-heading text-4xl font-bold leading-tight text-white md:text-6xl" style={getHeroEnterStyle()}>
              كم تسوى سيارتك؟
            </h1>
            <p className="hero-enter max-w-2xl text-base leading-8 text-body-copy/76" style={getHeroEnterStyle(100)}>
              اكتب مواصفاتها، ونقارنها بسيارات من نفس الموديل وسنوات قريبة، ونعطيك نطاق سعر بالدينار.
            </p>
          </div>
        </HeroShell>

        <section className="overflow-hidden rounded-[2.25rem] bg-white py-10 text-navy-950 md:rounded-[3.25rem] md:py-16">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <EstimateForm canReadText={Boolean(process.env.GEMINI_API_KEY?.trim())} models={referenceModels} />
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
