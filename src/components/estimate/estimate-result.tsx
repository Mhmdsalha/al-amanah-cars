import Link from "next/link";
import { MessageCircle } from "lucide-react";
import type { CarSpecs, Estimate } from "@/lib/estimate/engine";
import { type ReferenceModel, conditionLabels } from "@/lib/estimate/types";
import { formatPrice } from "@/lib/utils/format-price";
import { createWhatsAppMessageLink } from "@/lib/utils/whatsapp-link";

type EstimateResultProps = { car: CarSpecs; estimate: Estimate | null; model: ReferenceModel };

const shownComparables = 3;

const confidenceLabels: Record<Estimate["confidence"], string> = {
  high: "ثقة جيدة: السيارات المشابهة كثيرة وأسعارها متقاربة.",
  medium: "ثقة متوسطة: أسعار السيارات المشابهة متفاوتة قليلًا.",
  low: "ثقة منخفضة: السيارات المشابهة قليلة أو أسعارها متباعدة.",
};

const formatMileage = (mileage: number) => `${mileage.toLocaleString("en-US")} كم`;

export function EstimateResult({ car, estimate, model }: EstimateResultProps) {
  const title = `${model.brand} ${model.name} ${car.year}`;
  const specs = `${model.fuel}، ${formatMileage(car.mileage)}، الحالة: ${conditionLabels[car.condition]}`;
  const message = [
    `مرحباً، أريد بيع سيارتي: ${title}، ${specs}.`,
    estimate ? `التقدير على الموقع: من ${formatPrice(estimate.low)} إلى ${formatPrice(estimate.high)}.` : "أريد تقديراً لسعرها.",
  ].join("\n");
  const sellParams = new URLSearchParams({
    car_brand: model.brand,
    car_mileage: String(car.mileage),
    car_model: model.name,
    car_year: String(car.year),
  });

  return (
    <div className="grid gap-6 rounded-[1.75rem] bg-navy-950 p-6 text-body-copy md:p-8">
      <div className="grid gap-1">
        <h2 className="font-heading text-xl font-bold text-white">{title}</h2>
        <p className="text-sm leading-7 text-body-copy/75">{specs}</p>
      </div>

      {estimate ? (
        <>
          <div className="grid gap-2">
            <p className="text-sm font-bold text-body-copy/75">السعر المتوقع</p>
            <p className="font-heading text-3xl font-bold leading-snug text-white md:text-4xl">
              <span className="whitespace-nowrap">من {formatPrice(estimate.low)}</span>{" "}
              <span className="whitespace-nowrap">إلى {formatPrice(estimate.high)}</span>
            </p>
            <p className="text-base leading-7">السعر الأوسط: {formatPrice(estimate.price)}</p>
            <p className="text-sm leading-7 text-body-copy/75">{confidenceLabels[estimate.confidence]}</p>
          </div>

          <div className="grid gap-2 border-t border-white/10 pt-5">
            <h3 className="text-sm font-bold text-white">
              أقرب {Math.min(shownComparables, estimate.comparables.length)} من أصل {estimate.comparables.length}{" "}
              {estimate.comparables.length > 10 ? "سيارة" : "سيارات"} قارنّا بها
            </h3>
            <ul className="grid">
              {estimate.comparables.slice(0, shownComparables).map((reference, index) => (
                <li className="flex items-baseline justify-between gap-4 border-b border-white/10 py-3 text-sm last:border-b-0" key={index}>
                  <span className="text-body-copy/80">
                    {reference.year} · {formatMileage(reference.mileage)} · {conditionLabels[reference.condition]}
                  </span>
                  <span className="whitespace-nowrap font-bold text-white">{formatPrice(reference.price)}</span>
                </li>
              ))}
            </ul>
          </div>
        </>
      ) : (
        <p className="text-base leading-8">
          ما عندنا سيارات مشابهة كافية لنعطيك رقمًا موثوقًا. أرسل المواصفات على واتساب ليقدّرها المعرض يدويًا.
        </p>
      )}

      <a
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-red-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
        href={createWhatsAppMessageLink(message)}
        rel="noreferrer"
        target="_blank"
      >
        <MessageCircle aria-hidden="true" size={18} />
        أرسلها للمعرض على واتساب
      </a>
      <Link
        className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/20 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
        href={`/sell-your-car?${sellParams}#sell-form`}
      >
        كمّل لصفحة بيع سيارتك
      </Link>

      {estimate ? (
        <p className="text-xs leading-6 text-body-copy/75">
          التقدير تجريبي ومبني على أسعار توضيحية، وليس سعر سوق فعليًا.
        </p>
      ) : null}
    </div>
  );
}
