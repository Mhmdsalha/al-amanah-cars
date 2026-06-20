import Image from "next/image";
import Link from "next/link";
import { Menu, MessageCircle } from "lucide-react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { showroomInfo } from "@/lib/site";
import { createWhatsAppLink } from "@/lib/utils/whatsapp-link";

const navItems = [
  { href: "/", label: "الرئيسية" },
  { href: "/cars", label: "السيارات" },
  { href: "/sell-your-car", label: "بيع سيارتك" },
  { href: "/about", label: "من نحن" },
];

export function Header() {
  const whatsappHref = createWhatsAppLink();
  const contactHref = whatsappHref === "#" ? "/about" : whatsappHref;

  return (
    <header className="sticky top-0 z-40 bg-[radial-gradient(circle_at_top_right,_rgba(220,38,38,0.18),_transparent_20rem),linear-gradient(135deg,_#0B1220_0%,_#101A2E_46%,_#16223B_100%)]">
      <div
        className="mx-auto grid h-20 max-w-7xl grid-cols-[auto_1fr] items-center gap-4 px-4 md:grid-cols-[1fr_auto_1fr] md:gap-6 md:px-8"
        dir="ltr"
      >
        <Link
          aria-label="الأمانة للسيارات"
          className="col-start-2 row-start-1 flex items-center justify-self-end focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 md:col-start-3"
          href="/"
        >
          <Image
            alt="الأمانة للسيارات"
            className="h-auto w-[180px] sm:w-[220px] md:w-[264px]"
            height={42}
            priority
            src="/brand/logo-full.png"
            width={264}
          />
        </Link>

        <nav
          aria-label="التنقل الرئيسي"
          className="col-start-2 row-start-1 hidden items-center gap-2 justify-self-center md:flex"
          dir="rtl"
        >
          {navItems.map((item) => (
            <Link
              className="rounded-lg px-3 py-2 text-sm font-bold text-body-copy/80 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          className="col-start-1 row-start-1 hidden min-h-10 items-center justify-center justify-self-start rounded-full bg-red-600 px-5 py-2 text-sm font-bold text-white shadow-red-soft transition duration-200 ease-out hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 motion-safe:hover:scale-[1.02] motion-safe:active:scale-[0.98] md:inline-flex"
          dir="rtl"
          href={contactHref}
          rel={whatsappHref === "#" ? undefined : "noreferrer"}
          target={whatsappHref === "#" ? undefined : "_blank"}
        >
          تواصل معنا
        </Link>

        <Sheet>
          <SheetTrigger
            aria-label="فتح القائمة"
            className="col-start-1 row-start-1 inline-flex h-11 w-11 items-center justify-center justify-self-start rounded-full border border-white/12 bg-white/5 text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 md:hidden"
          >
            <Menu aria-hidden="true" size={21} />
          </SheetTrigger>
          <SheetContent className="content-start gap-7 overflow-y-auto px-5 py-7" side="left">
            <SheetHeader className="pl-12">
              <SheetTitle>التنقل</SheetTitle>
              <SheetDescription>
                انتقل بسرعة بين الصفحات أو ابدأ التواصل مباشرة.
              </SheetDescription>
            </SheetHeader>

            <nav aria-label="التنقل عبر الهاتف" className="grid gap-2">
              {navItems.map((item) => (
                <SheetClose asChild key={item.href}>
                  <Link
                    className="flex min-h-12 items-center justify-between rounded-[calc(var(--radius)-0.45rem)] border border-white/10 bg-white/5 px-4 text-base font-bold text-body-copy transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                    href={item.href}
                  >
                    {item.label}
                    <span aria-hidden="true" className="h-2 w-2 rounded-full bg-red-600" />
                  </Link>
                </SheetClose>
              ))}
            </nav>

            <div className="grid gap-3 border-t border-white/10 pt-5 text-start">
              <p className="text-sm font-bold text-red-500">تواصل سريع</p>
              <p className="text-sm leading-7 text-body-copy/72">{showroomInfo.phoneDisplay}</p>
              <SheetClose asChild>
                <Link
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-red-soft transition hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                  href={contactHref}
                  rel={whatsappHref === "#" ? undefined : "noreferrer"}
                  target={whatsappHref === "#" ? undefined : "_blank"}
                >
                  <MessageCircle aria-hidden="true" size={18} />
                  ابدأ عبر واتساب
                </Link>
              </SheetClose>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
