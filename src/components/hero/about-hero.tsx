import Image from "next/image";
import { Award, Clock3, ShieldCheck } from "lucide-react";
import { RedDotHeading } from "@/components/shared/red-dot-heading";
import { HeroShell, getHeroEnterStyle } from "./hero-primitives";

type AboutHeroProps = {
  image: string;
};

const trustHighlights = [
  { icon: ShieldCheck, title: "فحص واضح", description: "حالة السيارة وتفاصيلها تشرح بلغة مباشرة قبل الزيارة." },
  { icon: Award, title: "اختيار محسوب", description: "لا نكدّس الخيارات، بل نركّز على السيارات التي تستحق العرض." },
  { icon: Clock3, title: "متابعة سريعة", description: "من أول استفسار وحتى المعاينة يبقى التواصل مختصرًا وواضحًا." },
];

export function AboutHero({ image }: AboutHeroProps) {
  return (
    <HeroShell
      className="bg-[linear-gradient(180deg,_#0B1220_0%,_#101A2E_100%)] pb-16 pt-12"
      id="about-hero"
    >
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="grid gap-6 text-start">
          <div className="hero-enter" style={getHeroEnterStyle()}>
            <RedDotHeading
              badge="من نحن"
              description="الأمانة ليست مجرد صفحة سيارات؛ هي طريقة عرض تحترم وقت الزائر، وتشرح الحالة بوضوح، وتسهّل التواصل قبل اتخاذ القرار."
              title="قصة المعرض"
              titleClassName="text-4xl md:text-6xl"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {trustHighlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <div className="hero-enter glass-panel grid gap-3 rounded-[calc(var(--radius)-0.125rem)] p-4" key={item.title} style={getHeroEnterStyle(100 + index * 100)}>
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-red-600/15 text-red-600">
                    <Icon aria-hidden="true" size={20} />
                  </span>
                  <div className="grid gap-2">
                    <p className="font-bold text-white">{item.title}</p>
                    <p className="text-sm leading-7 text-body-copy/72">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="hero-enter relative" style={getHeroEnterStyle(120)}>
          <div className="relative overflow-hidden rounded-b-[calc(var(--radius)+0.375rem)] rounded-t-[12rem] border border-white/10 bg-white/5 p-4 shadow-glass-soft">
            <div className="absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-b-[calc(var(--radius)-0.125rem)] rounded-t-[10.5rem]">
              <Image alt="صورة من معرض الأمانة" className="object-cover" fill sizes="(min-width: 1024px) 42vw, 100vw" src={image} />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(11,18,32,0.08)_0%,_rgba(11,18,32,0.68)_100%)]" />
            </div>
          </div>

          <div className="glass-panel absolute bottom-8 right-6 z-20 max-w-md rounded-[calc(var(--radius)-0.125rem)] p-5">
            <RedDotHeading
              description="نبني التجربة حول الثقة: صور قوية، تفاصيل أساسية قبل الاتصال، وسياق كافٍ حتى يشعر الزائر أنه يعرف ما سيراه قبل أن يصل."
              title="طريقة العرض أولًا"
              titleClassName="text-2xl md:text-3xl"
            />
          </div>
        </div>
      </div>
    </HeroShell>
  );
}
