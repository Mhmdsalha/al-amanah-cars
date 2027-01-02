import Link from "next/link";
import { ArrowUpRight, Camera, ImagePlus, UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroShell, getHeroEnterStyle } from "./hero-primitives";

export function SellYourCarHero({ formHref }: { formHref: string }) {
  return (
    <HeroShell
      className="bg-[linear-gradient(180deg,_#0B1220_0%,_#101A2E_100%)] pb-16 pt-12"
      id="sell-hero"
    >
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div className="grid gap-5 text-start">
          <span className="hero-enter inline-flex w-fit rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-bold text-body-copy" style={getHeroEnterStyle()}>
            بيع سيارتك معنا
          </span>
          <h1 className="hero-enter font-heading text-4xl font-bold leading-[1.04] text-white md:text-6xl" style={getHeroEnterStyle(100)}>
            حوّل سيارتك
            <br />
            إلى عرض واضح
          </h1>
          <p className="hero-enter max-w-2xl text-base leading-8 text-body-copy/76" style={getHeroEnterStyle(200)}>
            جهّز الصور الأساسية، اكتب الحالة بدقة، وأرسل التفاصيل بطريقة مرتبة تسهّل علينا مراجعة الطلب والعودة إليك بسرعة.
          </p>

          <div className="hero-enter flex flex-wrap items-center gap-3" style={getHeroEnterStyle(300)}>
            <Button asChild className="rounded-full px-6">
              <Link href={formHref}>
                جهّز البيانات
                <ArrowUpRight aria-hidden="true" className="rtl:[transform:scaleX(-1)]" size={18} />
              </Link>
            </Button>
            <Button asChild className="rounded-full px-6" variant="outline">
              <Link href="/estimate">قدّر سعر سيارتك</Link>
            </Button>
          </div>
        </div>

        <div className="hero-enter glass-panel relative overflow-hidden rounded-[calc(var(--radius)+0.5rem)] p-6 shadow-glass-soft" style={getHeroEnterStyle(120)}>
          <div className="relative grid min-h-[30rem] place-items-center overflow-hidden rounded-[calc(var(--radius)-0.125rem)] bg-[linear-gradient(180deg,_rgba(255,255,255,0.03)_0%,_rgba(220,38,38,0.08)_100%)] p-6">
            <div className="absolute inset-y-8 left-8 right-8 rounded-[44%_56%_63%_37%/44%_43%_57%_56%] bg-[linear-gradient(135deg,_rgba(220,38,38,0.18)_0%,_rgba(255,255,255,0.08)_100%)]" />

            <div className="relative grid w-full max-w-[24rem] gap-4">
              <div className="glass-panel grid gap-4 rounded-[calc(var(--radius)-0.125rem)] p-5">
                <div className="flex items-center justify-between gap-4">
                  <div className="grid gap-1 text-start">
                    <p className="text-sm font-bold text-red-500">ملف العرض</p>
                    <p className="text-lg font-bold text-white">صور + حالة + سعر متوقع</p>
                  </div>
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white">
                    <UploadCloud aria-hidden="true" size={20} />
                  </span>
                </div>
                <div className="rounded-[calc(var(--radius)-0.375rem)] border border-dashed border-white/15 bg-white/5 px-4 py-6 text-center text-sm leading-7 text-body-copy/74">
                  ارفع صور الواجهة، الجوانب، الداخلية، والعداد لتسريع المراجعة.
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="glass-panel grid gap-3 rounded-[calc(var(--radius)-0.125rem)] p-4 text-start">
                  <Camera aria-hidden="true" className="text-red-500" size={18} />
                  <p className="font-bold text-white">لقطات واضحة</p>
                  <p className="text-sm leading-7 text-body-copy/72">إضاءة جيدة، وزوايا تغطي الحالة بصدق.</p>
                </div>
                <div className="glass-panel grid gap-3 rounded-[calc(var(--radius)-0.125rem)] p-4 text-start">
                  <ImagePlus aria-hidden="true" className="text-red-500" size={18} />
                  <p className="font-bold text-white">تفاصيل تهم المشتري</p>
                  <p className="text-sm leading-7 text-body-copy/72">العداد، الصيانة، والملحوظات الأساسية.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </HeroShell>
  );
}
