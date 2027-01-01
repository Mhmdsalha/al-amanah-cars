import type { CarCategory } from "@/lib/types/car";

export type CarsSort = "newest" | "price-asc" | "price-desc" | "year-desc" | "mileage-asc";

export type CarsFilters = {
  brand: string;
  category: CarCategory | "";
  fuelType: string;
  maxMileage: string;
  maxPrice: string;
  maxYear: string;
  minPrice: string;
  minYear: string;
  q: string;
  sort: CarsSort;
  transmission: string;
};

type SearchParamsInput = Record<string, string | string[] | undefined>;

export const categoryLabels: Record<CarCategory, string> = {
  electric: "كهربائية",
  german: "ألمانية",
  korean: "كورية",
};

export const sortOptions: Array<{ label: string; value: CarsSort }> = [
  { label: "الأحدث", value: "newest" },
  { label: "السعر: الأقل أولًا", value: "price-asc" },
  { label: "السعر: الأعلى أولًا", value: "price-desc" },
  { label: "سنة الصنع: الأحدث", value: "year-desc" },
  { label: "الممشى: الأقل", value: "mileage-asc" },
];

export const priceRanges = [
  { label: "أقل من 40 ألف", maxPrice: "40000", minPrice: "" },
  { label: "40 - 60 ألف", maxPrice: "60000", minPrice: "40000" },
  { label: "60 - 80 ألف", maxPrice: "80000", minPrice: "60000" },
  { label: "أكثر من 80 ألف", maxPrice: "", minPrice: "80000" },
];

export const emptyCarsFilters: CarsFilters = {
  brand: "",
  category: "",
  fuelType: "",
  maxMileage: "",
  maxPrice: "",
  maxYear: "",
  minPrice: "",
  minYear: "",
  q: "",
  sort: "newest",
  transmission: "",
};

const filterKeys = [
  "q",
  "brand",
  "category",
  "minPrice",
  "maxPrice",
  "minYear",
  "maxYear",
  "maxMileage",
  "transmission",
  "fuelType",
] as const;

const maxTextLength = 60;

function readText(params: SearchParamsInput, key: string) {
  const rawValue = params[key];
  const value = Array.isArray(rawValue) ? rawValue[0] : rawValue;

  return (value ?? "").trim().slice(0, maxTextLength);
}

function readNumber(params: SearchParamsInput, key: string) {
  const digits = toLatinDigits(readText(params, key)).replace(/[,٬\s]/g, "");

  return /^\d{1,9}$/.test(digits) ? digits : "";
}

export function toLatinDigits(value: string) {
  return value.replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660));
}

export function parseCarsFilters(searchParams: SearchParamsInput): CarsFilters {
  const category = readText(searchParams, "category");
  const sort = readText(searchParams, "sort");

  return {
    brand: readText(searchParams, "brand"),
    category: category in categoryLabels ? (category as CarCategory) : "",
    fuelType: readText(searchParams, "fuelType"),
    maxMileage: readNumber(searchParams, "maxMileage"),
    maxPrice: readNumber(searchParams, "maxPrice"),
    maxYear: readNumber(searchParams, "maxYear"),
    minPrice: readNumber(searchParams, "minPrice"),
    minYear: readNumber(searchParams, "minYear"),
    q: readText(searchParams, "q"),
    sort: sortOptions.find((option) => option.value === sort)?.value ?? "newest",
    transmission: readText(searchParams, "transmission"),
  };
}

export function createCarsSearchParams(filters: Partial<CarsFilters>) {
  const params = new URLSearchParams();

  filterKeys.forEach((key) => {
    const value = filters[key]?.trim();

    if (value) {
      params.set(key, value);
    }
  });

  if (filters.sort && filters.sort !== "newest") {
    params.set("sort", filters.sort);
  }

  return params;
}

export function createCarsHref(filters: Partial<CarsFilters>) {
  const params = createCarsSearchParams(filters);

  return params.size ? `/cars?${params.toString()}` : "/cars";
}

export function countActiveCarsFilters(filters: CarsFilters) {
  return filterKeys.reduce((count, key) => count + (filters[key] ? 1 : 0), 0);
}
