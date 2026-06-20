import Image from "next/image";
import Link from "next/link";
import { MessageCircle, ShieldCheck, Sparkles, TimerReset } from "lucide-react";
import { showroomInfo } from "@/lib/site";
import { createWhatsAppLink } from "@/lib/utils/whatsapp-link";
import { cn } from "@/lib/utils/cn";

type FinalCtaBandProps = {
  badge?: string;
  buttonLabel?: string;
  className?: string;
  description?: string;
  headline?: string[];
  hideBadge?: boolean;
  image: string;
};

const trustItems = [
  { icon: ShieldCheck, label: "فحص واضح قبل كل عرض" },
  { icon: TimerReset, label: "رد سريع على واتساب" },
  { icon: Sparkles, label: "سيارات مختارة بعناية" },
];

export function FinalCtaBand({
  badge = "جاهز للخطوة التالية",
  buttonLabel = "ابدأ عبر واتساب",
  className,
  description = "ننسق معك تفاصيل السيارة المناسبة، ونشاركك الصور والمعلومات الأساسية بسرعة ووضوح قبل الزيارة.",
  headline = ["السيارة", "التي تبحث", "عنها هنا"],
  hideBadge = false,
  image,
}: FinalCtaBandProps) {
  const whatsappHref = createWhatsAppLink();
  const isWhatsAppReady = whatsappHref !== "#";

  return (
    <section className={cn("relative overflow-hidden bg-navy-950 py-20", className)}>
      <div className="absolute inset-0">
        <Image
          alt="لقطة سينمائية من معرض الأمانة"
          className="object-cover"
          fill
          sizes="100vw"
          src={image}
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,_rgba(11,18,32,0.92)_0%,_rgba(11,18,32,0.84)_45%,_rgba(11,18,32,0.65)_100%)]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 md:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <div className="grid gap-6 text-start">
          {!hideBadge ? (
            <span className="inline-flex w-fit items-center rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-bold text-body-copy">
              {badge}
            </span>
          ) : null}

          <div className="grid gap-2">
            <Image alt="الأمانة للسيارات" className="h-auto w-[170px]" height={27} src="/brand/logo-full.png" width={170} />
            <h2 className="font-heading text-4xl font-bold leading-[0.95] text-white md:text-6xl">
              {headline.map((line) => (
                <span className="block" key={line}>
                  {line}
                </span>
              ))}
              <span className="text-red-600">.</span>
            </h2>
          </div>

          <p className="max-w-2xl text-base leading-8 text-body-copy/78">{description}</p>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-red-600 px-6 py-3 text-sm font-bold text-white shadow-red-soft transition hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
              href={isWhatsAppReady ? whatsappHref : "/cars"}
              rel={isWhatsAppReady ? "noreferrer" : undefined}
              target={isWhatsAppReady ? "_blank" : undefined}
            >
              <MessageCircle aria-hidden="true" size={18} />
              {buttonLabel}
            </Link>

            {showroomInfo.phoneHref ? (
              <Link
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/12 bg-white/5 px-5 py-3 text-sm font-bold text-body-copy transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                href={showroomInfo.phoneHref}
              >
                {showroomInfo.phoneDisplay}
              </Link>
            ) : null}
          </div>
        </div>

        <div className="glass-panel grid gap-4 rounded-[calc(var(--radius)+0.5rem)] p-5 text-start">
          <p className="text-sm font-bold text-red-600">قبل الزيارة</p>
          {trustItems.map((item) => {
            const Icon = item.icon;

            return (
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3 last:border-b-0 last:pb-0" key={item.label}>
                <span className="text-sm font-medium text-body-copy/78">{item.label}</span>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white">
                  <Icon aria-hidden="true" size={18} />
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
