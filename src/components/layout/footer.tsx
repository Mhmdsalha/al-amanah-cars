import Image from "next/image";
import Link from "next/link";
import { Clock3, Globe, MapPin, MessageCircle, Phone, Share2 } from "lucide-react";
import { showroomInfo } from "@/lib/site";
import { createWhatsAppLink } from "@/lib/utils/whatsapp-link";

const footerLinks = [
  { href: "/", label: "الرئيسية" },
  { href: "/cars", label: "السيارات" },
  { href: "/sell-your-car", label: "بيع سيارتك" },
  { href: "/about", label: "من نحن" },
];

const contactItems = [
  { icon: MapPin, label: "العنوان", value: showroomInfo.address },
  { icon: Clock3, label: "ساعات العمل", value: showroomInfo.hours },
  { icon: Phone, label: "الهاتف", value: showroomInfo.phoneDisplay },
];

const socialIcons = {
  facebook: Share2,
  instagram: Globe,
  whatsapp: MessageCircle,
} as const;

export function Footer() {
  const whatsappHref = createWhatsAppLink();

  return (
    <footer className="bg-navy-950 text-body-copy">
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-8 md:px-8">
        <div className="grid gap-5 lg:grid-cols-[1.2fr_0.82fr_0.95fr_0.9fr]">
          <div className="glass-panel grid gap-4 rounded-[calc(var(--radius)+0.125rem)] p-6 text-start">
            <Image alt="الأمانة للسيارات" className="h-auto w-[220px]" height={35} src="/brand/logo-full.png" width={220} />
            <p className="max-w-md text-sm leading-8 text-body-copy/76">
              عرض أكثر هدوءًا ووضوحًا للسيارات، مع تفاصيل أساسية تساعدك على المقارنة قبل أن تبدأ التواصل.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-red-soft transition hover:bg-red-700"
                href={whatsappHref !== "#" ? whatsappHref : "/cars"}
                rel={whatsappHref !== "#" ? "noreferrer" : undefined}
                target={whatsappHref !== "#" ? "_blank" : undefined}
              >
                ابدأ عبر واتساب
              </Link>
              <Link className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/12 bg-white/5 px-5 py-3 text-sm font-bold text-body-copy transition hover:bg-white/10" href="/cars">
                تصفّح المخزون
              </Link>
            </div>
          </div>

          <nav aria-label="روابط التذييل" className="glass-panel grid gap-4 rounded-[calc(var(--radius)+0.125rem)] p-6 text-start">
            <div className="inline-flex items-center gap-3 self-start">
              <p className="font-heading text-2xl font-bold text-white">روابط سريعة</p>
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-red-600" />
            </div>

            {footerLinks.map((item) => (
              <Link className="text-sm font-medium text-body-copy/76 transition hover:text-white" href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="glass-panel grid gap-4 rounded-[calc(var(--radius)+0.125rem)] p-6 text-start">
            <div className="inline-flex items-center gap-3 self-start">
              <p className="font-heading text-2xl font-bold text-white">بيانات المعرض</p>
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-red-600" />
            </div>

            <div className="grid gap-4">
              {contactItems.map((item) => {
                const Icon = item.icon;

                return (
                  <div className="flex items-start gap-3" key={item.label}>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white">
                      <Icon aria-hidden="true" size={16} />
                    </span>
                    <div className="grid gap-1">
                      <p className="text-xs font-bold text-body-copy/52">{item.label}</p>
                      {item.label === "الهاتف" && showroomInfo.phoneHref ? (
                        <Link className="text-sm leading-7 text-body-copy/78 transition hover:text-white" href={showroomInfo.phoneHref}>
                          {item.value}
                        </Link>
                      ) : (
                        <p className="text-sm leading-7 text-body-copy/78">{item.value}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="glass-panel grid gap-4 rounded-[calc(var(--radius)+0.125rem)] p-6 text-start">
            <div className="inline-flex items-center gap-3 self-start">
              <p className="font-heading text-2xl font-bold text-white">تواصل معنا</p>
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-red-600" />
            </div>

            <p className="text-sm leading-8 text-body-copy/76">
              حين تحتاج صورة إضافية أو مقارنة سريعة، ابدأ من القناة الأقرب لك.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              {showroomInfo.socialLinks.map((item) => {
                const Icon = socialIcons[item.key as keyof typeof socialIcons];
                const isActive = Boolean(item.href && item.href !== "#");

                if (!Icon) {
                  return null;
                }

                const classes =
                  "inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/5 text-white transition";

                return isActive ? (
                  <Link
                    aria-label={item.label}
                    className={`${classes} hover:bg-white/10`}
                    href={item.href!}
                    key={item.key}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <Icon aria-hidden="true" size={18} />
                  </Link>
                ) : (
                  <span aria-hidden="true" className={`${classes} opacity-55`} key={item.key}>
                    <Icon size={18} />
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-sm text-body-copy/60">
          <p>معرض الأمانة للسيارات</p>
          <p dir="ltr">© {new Date().getFullYear()}</p>
        </div>
      </div>
    </footer>
  );
}
