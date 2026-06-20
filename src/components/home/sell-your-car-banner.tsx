import Image from "next/image";
import Link from "next/link";
import { ArrowUpLeft } from "lucide-react";
import { Reveal } from "@/components/home/reveal";

type SellYourCarBannerProps = {
  image: string;
};

export function SellYourCarBanner({ image }: SellYourCarBannerProps) {
  return (
    <section className="bg-white py-20 text-navy-950">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <Reveal>
          <div className="grid overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,_#111827_0%,_#1F2937_55%,_#0B1220_100%)] text-white lg:grid-cols-[1.1fr_0.9fr]">
            <div className="grid gap-6 p-8 md:p-12">
              <p className="text-sm font-bold text-red-600">بع سيارتك معنا</p>
              <h2 className="font-heading text-3xl font-bold leading-tight md:text-5xl">
                ارفع التفاصيل والصور
                <br />
                واحصل على عرض واضح
              </h2>
              <p className="max-w-xl text-base leading-8 text-body-copy/80">
                نموذج عربي بسيط يرسل لنا تفاصيل السيارة والصور وبيانات التواصل حتى نراجعها بسرعة ونتواصل معك مباشرة.
              </p>
              <Link
                className="inline-flex w-fit items-center gap-2 rounded-full bg-red-600 px-6 py-3 text-sm font-bold text-white shadow-red-soft transition duration-200 ease-out hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 motion-safe:hover:scale-[1.02] motion-safe:active:scale-[0.98]"
                href="/sell-your-car"
              >
                ابدأ التقييم
                <ArrowUpLeft aria-hidden="true" size={18} />
              </Link>
            </div>
            <div className="relative min-h-[320px]">
              <Image
                alt="عرض بيع السيارة"
                className="object-cover"
                fill
                sizes="(min-width: 1024px) 38vw, 100vw"
                src={image}
              />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent via-navy-950/20 to-navy-950/80" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
