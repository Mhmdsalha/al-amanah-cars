"use client";

import Link from "next/link";
import { type ChangeEvent, type FormEvent, startTransition, useActionState, useEffect, useRef, useState } from "react";
import { CircleCheck, ImagePlus, X } from "lucide-react";
import { type SellFormState, sendSellRequest } from "@/app/sell-your-car/actions";
import { FieldError, TextAreaField, TextField, focusFirstError } from "@/components/forms/field";
import { Button } from "@/components/ui/button";
import { shrinkPhoto } from "@/lib/utils/shrink-photo";
import { maxRequestPhotos } from "@/lib/validation";

type Photo = { file: File; url: string };

const startState: SellFormState = { errors: {}, isSent: false, message: "" };
const prefilledFields = ["car_brand", "car_model", "car_year", "car_mileage"];
// Vercel refuses requests over 4.5 MB, so the photos together stay below that.
const maxTotalSize = 3.6 * 1024 * 1024;

export function SellForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const sentRef = useRef<HTMLDivElement>(null);
  const photosRef = useRef<Photo[]>([]);
  const [prefill, setPrefill] = useState<Record<string, string>>({});
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [photoMessage, setPhotoMessage] = useState("");
  const [isReadingPhotos, setIsReadingPhotos] = useState(false);
  const [state, send, isSending] = useActionState(
    (previous: SellFormState, form: FormData) =>
      sendSellRequest(previous, form).catch(() => ({
        ...startState,
        message: "ما وصل الطلب. تأكد من الإنترنت وجرّب مرة ثانية.",
      })),
    startState,
  );

  // The estimate page links here with the car details. Reading them here keeps the page static.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    setPrefill(Object.fromEntries(prefilledFields.map((name) => [name, (params.get(name) ?? "").slice(0, 80)])));
  }, []);

  useEffect(() => {
    if (state.isSent) {
      sentRef.current?.focus();
    } else {
      focusFirstError(formRef.current);
    }
  }, [state]);

  useEffect(() => {
    photosRef.current = photos;
  }, [photos]);

  useEffect(() => () => photosRef.current.forEach((photo) => URL.revokeObjectURL(photo.url)), []);

  async function addPhotos(event: ChangeEvent<HTMLInputElement>) {
    const files = [...(event.target.files ?? [])];
    const chosen = files.slice(0, maxRequestPhotos - photos.length);
    const added: Photo[] = [];
    let totalSize = photos.reduce((sum, photo) => sum + photo.file.size, 0);
    let message = files.length > chosen.length ? `أضفنا أول ${maxRequestPhotos} صور فقط.` : "";

    event.target.value = "";
    setPhotoMessage("");
    setIsReadingPhotos(true);

    for (const file of chosen) {
      try {
        const smaller = await shrinkPhoto(file, 1400);

        if (totalSize + smaller.size > maxTotalSize) {
          message = "حجم الصور كبير، فأضفنا ما يتسع منها.";
          break;
        }

        totalSize += smaller.size;
        added.push({ file: smaller, url: URL.createObjectURL(smaller) });
      } catch {
        message = "بعض الملفات ليست صورًا نقدر نقرأها. جرّب JPG أو PNG.";
      }
    }

    setPhotos([...photos, ...added]);
    setPhotoMessage(message);
    setIsReadingPhotos(false);
  }

  function removePhoto(photo: Photo) {
    URL.revokeObjectURL(photo.url);
    setPhotos(photos.filter((item) => item !== photo));
  }

  // Submitting by hand keeps what was typed. React clears a form after its `action` runs.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);

    photos.forEach((photo) => form.append("photos", photo.file));
    startTransition(() => send(form));
  }

  if (state.isSent) {
    return (
      <div className="grid justify-items-center gap-4 py-10 text-center outline-none" ref={sentRef} role="status" tabIndex={-1}>
        <CircleCheck aria-hidden="true" className="text-green-700" size={48} />
        <h3 className="font-heading text-2xl font-bold">وصلنا طلبك</h3>
        <p className="max-w-md text-base leading-8 text-slate-700">نراجع التفاصيل والصور، ونتواصل معك على رقم الهاتف الذي كتبته.</p>
      </div>
    );
  }

  const { errors } = state;
  const photosLeft = maxRequestPhotos - photos.length;

  return (
    <form
      className="grid gap-5 sm:grid-cols-2"
      key={prefilledFields.map((name) => prefill[name]).join("|")}
      noValidate
      onSubmit={handleSubmit}
      ref={formRef}
    >
      <TextField autoComplete="name" error={errors.owner_name} label="الاسم" maxLength={80} name="owner_name" />
      <TextField
        autoComplete="tel"
        dir="ltr"
        error={errors.owner_phone}
        inputMode="tel"
        label="رقم الهاتف"
        maxLength={20}
        name="owner_phone"
        placeholder="07X XXX XXXX"
      />
      <TextField
        defaultValue={prefill.car_brand}
        error={errors.car_brand}
        label="الماركة"
        maxLength={60}
        name="car_brand"
        placeholder="مثال: كيا"
      />
      <TextField
        defaultValue={prefill.car_model}
        error={errors.car_model}
        label="الموديل"
        maxLength={80}
        name="car_model"
        placeholder="مثال: سبورتاج"
      />
      <TextField
        defaultValue={prefill.car_year}
        error={errors.car_year}
        inputMode="numeric"
        label="سنة الصنع"
        maxLength={4}
        name="car_year"
        placeholder="مثال: 2021"
      />
      <TextField
        defaultValue={prefill.car_mileage}
        error={errors.car_mileage}
        inputMode="numeric"
        label="الممشى بالكيلومتر"
        maxLength={9}
        name="car_mileage"
        placeholder="مثال: 60000"
      />
      <TextField
        className="sm:col-span-2"
        error={errors.car_price}
        inputMode="numeric"
        label="السعر المتوقع بالدينار (اختياري)"
        maxLength={10}
        name="car_price"
      />
      <TextAreaField
        className="sm:col-span-2"
        error={errors.car_description}
        label="حالة السيارة والصيانة (اختياري)"
        maxLength={1000}
        name="car_description"
      />

      {/* Hidden from people and from screen readers. */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          الموقع الإلكتروني
          <input autoComplete="off" name="website" tabIndex={-1} />
        </label>
      </div>

      <fieldset className="grid min-w-0 gap-3 sm:col-span-2">
        <legend className="mb-2 text-sm font-bold">صور السيارة (اختياري، حتى {maxRequestPhotos} صور)</legend>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
          {photos.map((photo, index) => (
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-slate-200" key={photo.url}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt={`الصورة ${index + 1}`} className="h-full w-full object-cover" src={photo.url} />
              <button
                aria-label={`إزالة الصورة ${index + 1}`}
                className="absolute left-1 top-1 inline-flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-600"
                onClick={() => removePhoto(photo)}
                type="button"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-lg">
                  <X aria-hidden="true" size={18} />
                </span>
              </button>
            </div>
          ))}
          {photosLeft > 0 ? (
            <label className="grid aspect-square cursor-pointer place-content-center justify-items-center gap-2 rounded-2xl border-2 border-dashed border-slate-300 p-2 text-center text-sm font-bold text-slate-700 transition focus-within:border-red-600 hover:border-red-600">
              <ImagePlus aria-hidden="true" size={24} />
              {isReadingPhotos ? "نجهّز الصور..." : "أضف صورًا"}
              <input accept="image/*" className="sr-only" disabled={isReadingPhotos} multiple onChange={addPhotos} type="file" />
            </label>
          ) : null}
        </div>
        <p aria-live="polite" className="text-sm font-bold leading-7 text-slate-700 empty:hidden">
          {photoMessage}
        </p>
        <FieldError error={errors.photos} name="photos" />
      </fieldset>

      <div className="grid gap-2 sm:col-span-2">
        <label className="flex items-start gap-3 text-sm leading-7">
          <input
            aria-describedby={errors.consent ? "consent-error" : undefined}
            aria-invalid={Boolean(errors.consent)}
            className="mt-1 h-5 w-5 shrink-0 accent-red-600 [color-scheme:light]"
            name="consent"
            type="checkbox"
          />
          <span>
            أوافق على حفظ هذه المعلومات لمراجعة سيارتي والتواصل معي، حسب{" "}
            <Link className="font-bold text-red-700 underline underline-offset-4" href="/privacy" target="_blank">
              سياسة الخصوصية
            </Link>
            .
          </span>
        </label>
        <FieldError error={errors.consent} name="consent" />
      </div>

      <p className="text-sm font-bold leading-7 text-red-700 empty:hidden sm:col-span-2" role="alert">
        {state.message}
      </p>
      <Button className="rounded-full sm:col-span-2" disabled={isSending || isReadingPhotos} size="lg" type="submit">
        {isSending ? "نرسل الطلب..." : "أرسل الطلب"}
      </Button>
    </form>
  );
}
