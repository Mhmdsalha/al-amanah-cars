"use client";

import Image from "next/image";
import Link from "next/link";
import { type ChangeEvent, type FormEvent, startTransition, useActionState, useEffect, useRef, useState } from "react";
import { ImagePlus, X } from "lucide-react";
import { type CarFormState, saveCar, uploadCarPhoto } from "@/app/dashboard/actions";
import { FieldError, SelectField, TextAreaField, TextField, focusFirstError } from "@/components/forms/field";
import { Button } from "@/components/ui/button";
import type { Car } from "@/lib/types/car";
import { categoryLabels } from "@/lib/utils/car-filters";
import { shrinkPhoto } from "@/lib/utils/shrink-photo";
import { carStatusLabels, conditions, fuelTypes, maxCarPhotos, transmissions } from "@/lib/validation";

const toOptions = (values: string[]) => values.map((value) => ({ label: value, value }));
const labelsToOptions = (labels: Record<string, string>) => Object.entries(labels).map(([value, label]) => ({ label, value }));
const startState: CarFormState = { errors: {}, message: "" };

export function CarForm({ car }: { car?: Car }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [images, setImages] = useState(car?.images ?? []);
  const [photoError, setPhotoError] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [{ errors, message }, save, isSaving] = useActionState(saveCar.bind(null, car?.id ?? null), startState);

  useEffect(() => {
    focusFirstError(formRef.current);
  }, [errors]);

  async function addPhotos(event: ChangeEvent<HTMLInputElement>) {
    const files = [...(event.target.files ?? [])].slice(0, maxCarPhotos - images.length);

    event.target.value = "";
    setPhotoError("");
    setIsUploading(true);

    for (const file of files) {
      try {
        const form = new FormData();

        form.set("photo", await shrinkPhoto(file, 2000));

        const result = await uploadCarPhoto(form);

        if ("url" in result) {
          setImages((current) => [...current, result.url]);
        } else {
          setPhotoError(result.error);
        }
      } catch {
        setPhotoError("ما قدرنا نرفع إحدى الصور. جرّب صورة JPG أو PNG.");
      }
    }

    setIsUploading(false);
  }

  function makeFirst(image: string) {
    setImages([image, ...images.filter((item) => item !== image)]);
  }

  // Submitting by hand keeps what was typed. React clears a form after its `action` runs.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);

    startTransition(() => save(form));
  }

  return (
    <form className="grid gap-5 rounded-3xl border border-slate-200 bg-white p-5 sm:grid-cols-2 md:p-8" noValidate onSubmit={handleSubmit} ref={formRef}>
      <TextField className="sm:col-span-2" defaultValue={car?.title} error={errors.title} label="اسم السيارة" maxLength={120} name="title" placeholder="مثال: كيا سبورتاج GT-Line" />
      <TextField defaultValue={car?.brand} error={errors.brand} label="الماركة" maxLength={60} name="brand" />
      <SelectField defaultValue={car?.category} error={errors.category} label="الفئة" name="category" options={labelsToOptions(categoryLabels)} />
      <TextField defaultValue={car?.price} error={errors.price} inputMode="numeric" label="السعر بالدينار" name="price" />
      <TextField defaultValue={car?.year} error={errors.year} inputMode="numeric" label="سنة الصنع" name="year" />
      <TextField defaultValue={car?.mileage} error={errors.mileage} inputMode="numeric" label="الممشى بالكيلومتر" name="mileage" />
      <TextField defaultValue={car?.color} error={errors.color} label="اللون" maxLength={40} name="color" />
      <SelectField defaultValue={car?.fuel_type} error={errors.fuel_type} label="الوقود" name="fuel_type" options={toOptions(fuelTypes)} />
      <SelectField defaultValue={car?.transmission} error={errors.transmission} label="ناقل الحركة" name="transmission" options={toOptions(transmissions)} />
      <SelectField defaultValue={car?.condition} error={errors.condition} label="الحالة" name="condition" options={toOptions(conditions)} />
      <SelectField defaultValue={car?.status ?? "available"} error={errors.status} label="حالة العرض" name="status" options={labelsToOptions(carStatusLabels)} />
      <TextAreaField className="sm:col-span-2" defaultValue={car?.description ?? ""} error={errors.description} label="الوصف (اختياري)" maxLength={2000} name="description" />

      <fieldset className="grid min-w-0 gap-3 sm:col-span-2">
        <legend className="mb-2 text-sm font-bold">الصور (الأولى هي الرئيسية)</legend>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {images.map((image, index) => (
            <div className="grid gap-1" key={image}>
              <input name="images" type="hidden" value={image} />
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-200">
                <Image alt={`الصورة ${index + 1}`} className="object-cover" fill sizes="240px" src={image} />
                <button
                  aria-label={`إزالة الصورة ${index + 1}`}
                  className="absolute left-1 top-1 inline-flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-600"
                  onClick={() => setImages(images.filter((item) => item !== image))}
                  type="button"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-lg">
                    <X aria-hidden="true" size={18} />
                  </span>
                </button>
              </div>
              {index ? (
                <button className="min-h-11 rounded-full text-sm font-bold text-slate-700 hover:bg-slate-100" onClick={() => makeFirst(image)} type="button">
                  اجعلها الرئيسية
                </button>
              ) : null}
            </div>
          ))}
          {images.length < maxCarPhotos ? (
            <label className="grid aspect-[4/3] cursor-pointer place-content-center justify-items-center gap-2 rounded-2xl border-2 border-dashed border-slate-300 text-sm font-bold text-slate-700 transition focus-within:border-red-600 hover:border-red-600">
              <ImagePlus aria-hidden="true" size={24} />
              {isUploading ? "نرفع الصور..." : "أضف صورًا"}
              <input accept="image/*" className="sr-only" disabled={isUploading} multiple onChange={addPhotos} type="file" />
            </label>
          ) : null}
        </div>
        <FieldError error={photoError || errors.images} name="images" />
      </fieldset>

      <label className="flex min-h-11 items-center gap-3 text-sm font-bold sm:col-span-2">
        <input className="h-5 w-5 accent-red-600 [color-scheme:light]" defaultChecked={car?.is_featured} name="is_featured" type="checkbox" />
        اعرضها ضمن السيارات المميزة بالرئيسية
      </label>

      <p className="text-sm font-bold text-red-700 empty:hidden sm:col-span-2" role="alert">
        {message}
      </p>
      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <Button className="rounded-full px-8" disabled={isSaving || isUploading} size="lg" type="submit">
          {isSaving ? "نحفظ..." : "احفظ السيارة"}
        </Button>
        <Link className="inline-flex min-h-12 items-center rounded-full px-5 text-sm font-bold hover:bg-slate-100" href="/dashboard">
          إلغاء
        </Link>
      </div>
    </form>
  );
}
