import type { Car } from "@/lib/types/car";

export const maxComparedCars = 3;

/** Reads `?cars=a,b,c` and ignores repeated ids and anything past the limit. */
export function parseCompareIds(value: string | string[] | undefined) {
  const ids = String(value ?? "").split(",").map((id) => id.trim());

  return [...new Set(ids.filter(Boolean))].slice(0, maxComparedCars);
}

export function createCompareHref(carIds: string[]) {
  return carIds.length ? `/compare?cars=${carIds.map(encodeURIComponent).join(",")}` : "/compare";
}

const comparedFields = {
  mileage: { label: "الأقل ممشى", pick: Math.min },
  price: { label: "الأقل سعرًا", pick: Math.min },
  year: { label: "الأحدث", pick: Math.max },
};

/** The label for a car that wins this field, or null when it does not or when every car is equal. */
export function getAdvantage(field: keyof typeof comparedFields, car: Car, cars: Car[]) {
  const { label, pick } = comparedFields[field];
  const values = cars.map((item) => item[field]);
  const isTie = values.every((value) => value === values[0]);

  return !isTie && car[field] === pick(...values) ? label : null;
}
