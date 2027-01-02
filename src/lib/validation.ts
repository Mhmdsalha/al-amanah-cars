import type { CarCategory, CarStatus, SellRequestStatus } from "@/lib/types/car";
// The extension lets the tests load this file directly with Node.
import { toLatinDigits } from "./utils/car-filters.ts";

export const carStatusLabels: Record<CarStatus, string> = { available: "متاحة", reserved: "محجوزة", sold: "مباعة" };
export const requestStatusLabels: Record<SellRequestStatus, string> = {
  new: "جديد",
  reviewed: "تمت مراجعته",
  listed: "عُرضت السيارة",
  rejected: "مرفوض",
};
export const fuelTypes = ["بنزين", "هايبرد", "كهرباء", "ديزل"];
export const transmissions = ["أوتوماتيك", "يدوي"];
export const conditions = ["وكالة", "شبه جديدة", "ممتازة", "جيدة جدًا", "جيدة"];

export const maxCarPhotos = 12;
export const maxRequestPhotos = 6;

const categories: CarCategory[] = ["german", "korean", "electric"];

export type FieldErrors = Record<string, string>;

/** Collects an error for each invalid field, so the form can show all of them at once. */
class FormReader {
  readonly errors: FieldErrors = {};

  private readonly form: FormData;

  constructor(form: FormData) {
    this.form = form;
  }

  text(name: string, { max, min = 1, optional = false }: { max: number; min?: number; optional?: boolean }) {
    const value = this.raw(name);

    if (!value && optional) {
      return null;
    }

    if (!value) {
      this.errors[name] = "هذا الحقل مطلوب.";
    } else if (value.length < min) {
      this.errors[name] = `اكتب ${min} أحرف على الأقل.`;
    } else if (value.length > max) {
      this.errors[name] = `النص أطول من ${max} حرفًا.`;
    }

    return value;
  }

  number(name: string, { max, min, optional = false }: { max: number; min: number; optional?: boolean }) {
    const value = toLatinDigits(this.raw(name)).replace(/[,٬\s]/g, "");

    if (!value && optional) {
      return null;
    }

    const number = /^\d{1,9}$/.test(value) ? Number(value) : Number.NaN;

    if (!value) {
      this.errors[name] = "هذا الحقل مطلوب.";
    } else if (!(number >= min && number <= max)) {
      this.errors[name] = `اكتب رقمًا بين ${min.toLocaleString("en-US")} و${max.toLocaleString("en-US")}.`;
    }

    return number;
  }

  choice<Value extends string>(name: string, options: readonly Value[]) {
    const value = this.raw(name) as Value;

    if (!options.includes(value)) {
      this.errors[name] = "اختر من القائمة.";
    }

    return value;
  }

  phone(name: string) {
    const digits = toLatinDigits(this.raw(name)).replace(/[\s()-]/g, "");
    const value = digits.replace(/^00/, "+").replace(/^0(?=7\d{8}$)/, "+962");

    if (!/^\+?\d{8,15}$/.test(value)) {
      this.errors[name] = "اكتب رقم هاتف صحيح، مثل 0791234567.";
    }

    return value;
  }

  private raw(name: string) {
    const value = this.form.get(name);

    return typeof value === "string" ? value.trim() : "";
  }
}

const firstYear = 1980;
// Next year's models are sold before the year begins.
const getLastYear = () => new Date().getFullYear() + 1;

/** `photoPrefix` is the address of the car photos bucket. Other addresses are refused. */
export function readCar(form: FormData, photoPrefix: string) {
  const reader = new FormReader(form);
  const images = form.getAll("images").filter((image) => typeof image === "string");
  const car = {
    brand: reader.text("brand", { max: 60 }),
    category: reader.choice("category", categories),
    color: reader.text("color", { max: 40 }),
    condition: reader.choice("condition", conditions),
    description: reader.text("description", { max: 2000, optional: true }),
    fuel_type: reader.choice("fuel_type", fuelTypes),
    images,
    is_featured: form.get("is_featured") === "on",
    mileage: reader.number("mileage", { max: 2_000_000, min: 0 }),
    price: reader.number("price", { max: 10_000_000, min: 1 }),
    status: reader.choice("status", Object.keys(carStatusLabels) as CarStatus[]),
    title: reader.text("title", { max: 120 }),
    transmission: reader.choice("transmission", transmissions),
    year: reader.number("year", { max: getLastYear(), min: firstYear }),
  };

  const isAllowed = (image: string) =>
    (image.startsWith(photoPrefix) || image.startsWith("/cars/")) && /^[\w./:-]+$/.test(image) && !image.includes("..");

  if (images.length > maxCarPhotos || !images.every(isAllowed)) {
    reader.errors.images = `اختر حتى ${maxCarPhotos} صورة من جهازك.`;
  }

  return { car, errors: reader.errors };
}

export function readSellRequest(form: FormData) {
  const reader = new FormReader(form);
  const request = {
    car_brand: reader.text("car_brand", { max: 60 }),
    car_description: reader.text("car_description", { max: 1000, optional: true }),
    car_mileage: reader.number("car_mileage", { max: 2_000_000, min: 0 }),
    car_model: reader.text("car_model", { max: 80 }),
    car_price: reader.number("car_price", { max: 10_000_000, min: 1, optional: true }),
    car_year: reader.number("car_year", { max: getLastYear(), min: firstYear }),
    owner_name: reader.text("owner_name", { max: 80, min: 2 }),
    owner_phone: reader.phone("owner_phone"),
  };

  if (form.get("consent") !== "on") {
    reader.errors.consent = "نحتاج موافقتك لنحفظ طلبك ونتواصل معك.";
  }

  return { errors: reader.errors, request };
}
