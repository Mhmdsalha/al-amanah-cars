"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { CarCondition, CarSpecs, Estimate } from "@/lib/estimate/engine";
import {
  type EstimateResponse,
  type ReadSpecs,
  type ReferenceModel,
  conditionLabels,
  firstYear,
  lastYear,
  maxDescriptionLength,
} from "@/lib/estimate/types";
import { toLatinDigits } from "@/lib/utils/car-filters";
import { createWhatsAppMessageLink } from "@/lib/utils/whatsapp-link";
import { EstimateResult } from "./estimate-result";

type Fields = { condition: string; mileage: string; modelId: string; year: string };

type EstimateFormProps = { canReadText: boolean; models: ReferenceModel[] };

const emptyFields: Fields = { condition: "", mileage: "", modelId: "", year: "" };
const fieldNames: Record<keyof Fields, string> = {
  modelId: "الموديل",
  year: "سنة الصنع",
  mileage: "الممشى",
  condition: "الحالة",
};
const years = Array.from({ length: lastYear - firstYear + 1 }, (_, index) => String(lastYear - index));

const readErrors: Record<string, string> = {
  busy: "المساعد مشغول الآن. عبّئ الحقول بنفسك، أو جرّب بعد دقيقة.",
  region: "قراءة الوصف غير متاحة في بلدك. عبّئ الحقول بنفسك.",
};
const defaultReadError = "ما قدرنا نقرأ الوصف. عبّئ الحقول بنفسك، أو جرّب مرة ثانية.";

const fieldClassName =
  "min-h-12 w-full min-w-0 rounded-lg border border-slate-300 bg-white px-4 text-base text-navy-950 outline-none transition placeholder:text-slate-500 focus:border-red-600 focus-visible:ring-2 focus-visible:ring-primary/60 [color-scheme:light]";

async function post(path: string, body: object) {
  const response = await fetch(path, {
    body: JSON.stringify(body),
    headers: { "Content-Type": "application/json" },
    method: "POST",
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error);
  }

  return data;
}

function describeMissing(fields: Fields) {
  const missing = (Object.keys(fieldNames) as Array<keyof Fields>).filter((name) => !fields[name]);

  return missing.length
    ? `راجع الحقول وكمّل: ${missing.map((name) => fieldNames[name]).join("، ")}.`
    : "عبّينا الحقول من وصفك. راجعها، وبعدها احسب السعر.";
}

export function EstimateForm({ canReadText, models }: EstimateFormProps) {
  const resultRef = useRef<HTMLDivElement>(null);
  // Changing a field makes an answer on its way out of date.
  const requestRef = useRef(0);
  const [fields, setFields] = useState(emptyFields);
  const [description, setDescription] = useState("");
  const [readMessage, setReadMessage] = useState("");
  const [isReading, setIsReading] = useState(false);
  const [isEstimating, setIsEstimating] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ car: CarSpecs; estimate: Estimate | null } | null>(null);

  const brands = [...new Set(models.map((model) => model.brand))];
  const resultModel = models.find((model) => model.id === result?.car.modelId);

  useEffect(() => {
    if (result) {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [result]);

  function changeFields(nextFields: Fields) {
    requestRef.current += 1;
    setFields(nextFields);
    setIsEstimating(false);
    setError("");
    setResult(null);
  }

  async function handleRead(event: FormEvent) {
    event.preventDefault();

    if (isReading || !description.trim()) {
      return;
    }

    setReadMessage("");
    setIsReading(true);

    try {
      const specs: ReadSpecs = await post("/api/estimate/read", { text: description });
      const nextFields = {
        condition: specs.condition ?? "",
        mileage: specs.mileage === null ? "" : String(specs.mileage),
        modelId: specs.modelId ?? "",
        year: specs.year === null ? "" : String(specs.year),
      };

      changeFields(nextFields);
      setReadMessage(describeMissing(nextFields));
    } catch (caughtError) {
      setReadMessage(readErrors[caughtError instanceof Error ? caughtError.message : ""] ?? defaultReadError);
    } finally {
      setIsReading(false);
    }
  }

  async function handleEstimate(event: FormEvent) {
    event.preventDefault();

    const requestId = ++requestRef.current;
    const car: CarSpecs = {
      condition: fields.condition as CarCondition,
      mileage: Number(fields.mileage),
      modelId: fields.modelId,
      year: Number(fields.year),
    };

    setError("");
    setIsEstimating(true);

    try {
      const { estimate }: EstimateResponse = await post("/api/estimate", car);

      if (requestId === requestRef.current) {
        setResult({ car, estimate });
      }
    } catch {
      if (requestId === requestRef.current) {
        setError("ما قدرنا نحسب السعر. جرّب مرة ثانية.");
      }
    } finally {
      if (requestId === requestRef.current) {
        setIsEstimating(false);
      }
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:items-start lg:gap-12">
      <div className="grid min-w-0 gap-8">
        {canReadText ? (
          <form className="grid gap-3" onSubmit={handleRead}>
            <label className="font-heading text-xl font-bold" htmlFor="car-description">
              اكتب الوصف بكلماتك
            </label>
            <textarea
              className={`${fieldClassName} min-h-24 resize-y py-3 leading-7`}
              id="car-description"
              maxLength={maxDescriptionLength}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="مثال: كيا سبورتاج 2021 بنزين، ماشية 60 ألف، نظيفة"
              value={description}
            />
            <div className="flex flex-wrap items-center gap-3">
              <Button className="rounded-full bg-navy-950 px-6 hover:bg-navy-800" disabled={isReading || !description.trim()} type="submit">
                <Sparkles aria-hidden="true" size={18} />
                {isReading ? "نقرأ الوصف..." : "عبّئ الحقول من الوصف"}
              </Button>
              <p className="text-xs leading-6 text-slate-600">يُرسل الوصف إلى Google، فلا تكتب معلومات شخصية.</p>
            </div>
            <p aria-live="polite" className="text-sm font-bold leading-7 text-navy-950 empty:hidden">
              {readMessage}
            </p>
          </form>
        ) : null}

        <form className="grid gap-4 sm:grid-cols-2" onSubmit={handleEstimate}>
          <h2 className="font-heading text-xl font-bold sm:col-span-2">مواصفات السيارة</h2>
          <label className="grid min-w-0 gap-2 text-sm font-bold sm:col-span-2">
            {fieldNames.modelId}
            <select
              className={fieldClassName}
              onChange={(event) => changeFields({ ...fields, modelId: event.target.value })}
              required
              value={fields.modelId}
            >
              <option value="">اختر الموديل</option>
              {brands.map((brand) => (
                <optgroup key={brand} label={brand}>
                  {models
                    .filter((model) => model.brand === brand)
                    .map((model) => (
                      <option key={model.id} value={model.id}>
                        {model.brand} {model.name} ({model.fuel})
                      </option>
                    ))}
                </optgroup>
              ))}
            </select>
          </label>
          <label className="grid min-w-0 gap-2 text-sm font-bold">
            {fieldNames.year}
            <select
              className={fieldClassName}
              onChange={(event) => changeFields({ ...fields, year: event.target.value })}
              required
              value={fields.year}
            >
              <option value="">اختر السنة</option>
              {years.map((year) => (
                <option key={year}>{year}</option>
              ))}
            </select>
          </label>
          <label className="grid min-w-0 gap-2 text-sm font-bold">
            {fieldNames.mileage} بالكيلومتر
            <input
              className={fieldClassName}
              inputMode="numeric"
              maxLength={7}
              onChange={(event) =>
                changeFields({ ...fields, mileage: toLatinDigits(event.target.value).replace(/\D/g, "").slice(0, 6) })
              }
              placeholder="60000"
              required
              value={fields.mileage}
            />
          </label>
          <label className="grid min-w-0 gap-2 text-sm font-bold sm:col-span-2">
            {fieldNames.condition}
            <select
              className={fieldClassName}
              onChange={(event) => changeFields({ ...fields, condition: event.target.value })}
              required
              value={fields.condition}
            >
              <option value="">اختر الحالة</option>
              {Object.entries(conditionLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <Button className="rounded-full sm:col-span-2" disabled={isEstimating} size="lg" type="submit">
            {isEstimating ? "نحسب السعر..." : "احسب السعر"}
          </Button>
          <p className="text-sm leading-7 text-slate-600 sm:col-span-2">
            سيارتك ليست في القائمة؟{" "}
            <a
              className="font-bold text-red-700 underline underline-offset-4"
              href={createWhatsAppMessageLink("مرحباً، أريد تقدير سعر سيارتي. الموديل والسنة والممشى والحالة: ")}
              rel="noreferrer"
              target="_blank"
            >
              أرسل مواصفاتها على واتساب
            </a>
          </p>
        </form>
      </div>

      <div aria-live="polite" className="min-w-0 scroll-mt-24 lg:sticky lg:top-24" ref={resultRef}>
        {error ? <p className="rounded-2xl bg-red-50 p-5 text-sm font-bold text-red-700">{error}</p> : null}
        {result && resultModel ? (
          <EstimateResult car={result.car} estimate={result.estimate} model={resultModel} />
        ) : (
          <div className="hidden gap-3 rounded-[1.75rem] border border-slate-200 bg-light-surface p-8 lg:grid">
            <h2 className="font-heading text-2xl font-bold">كيف نحسب السعر؟</h2>
            <ol className="grid list-decimal gap-2 ps-5 text-base leading-8 text-slate-700">
              <li>نأخذ سيارات من نفس الموديل، بفرق سنتين على الأكثر.</li>
              <li>نعدّل أسعارها حسب فرق السنة والممشى والحالة عن سيارتك.</li>
              <li>نعرض لك السعر الأوسط ونطاقًا حوله.</li>
            </ol>
          </div>
        )}
      </div>
    </div>
  );
}
