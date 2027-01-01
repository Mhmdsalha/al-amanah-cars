import { getBrandAsset } from "@/lib/data/showroom-assets";
import type { Car } from "@/lib/types/car";
import { type CarsSort, categoryLabels, toLatinDigits } from "@/lib/utils/car-filters";

// Arabic spelling varies (أ/ا, ة/ه, ى/ي), so both sides are reduced to one form before comparing.
function normalizeText(value: string) {
  return toLatinDigits(value)
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي");
}

function getSearchText(car: Car) {
  return normalizeText(
    [
      car.title,
      car.brand,
      getBrandAsset(car.brand)?.name ?? "",
      categoryLabels[car.category],
      car.fuel_type,
      // Korean and German cars can be electric too, so the category label alone misses them.
      car.fuel_type === "كهرباء" ? categoryLabels.electric : "",
      car.color,
      String(car.year),
    ].join(" "),
  );
}

export function searchCars(cars: Car[], query: string) {
  const words = normalizeText(query).split(/\s+/).filter(Boolean);

  if (!words.length) {
    return cars;
  }

  return cars.filter((car) => {
    const text = getSearchText(car);

    return words.every((word) => text.includes(word));
  });
}

const comparators: Record<CarsSort, (first: Car, second: Car) => number> = {
  "mileage-asc": (first, second) => first.mileage - second.mileage,
  newest: (first, second) => Date.parse(second.created_at) - Date.parse(first.created_at),
  "price-asc": (first, second) => first.price - second.price,
  "price-desc": (first, second) => second.price - first.price,
  "year-desc": (first, second) => second.year - first.year,
};

export function sortCars(cars: Car[], sort: CarsSort) {
  return [...cars].sort(comparators[sort]);
}
