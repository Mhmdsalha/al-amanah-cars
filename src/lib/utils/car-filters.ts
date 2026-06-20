import type { CarCategory } from "@/lib/types/car";

export type CarsFilters = {
  brand: string;
  category: CarCategory | "";
  fuelType: string;
  maxMileage: string;
  maxPrice: string;
  maxYear: string;
  minPrice: string;
  minYear: string;
  transmission: string;
};

type SearchParamsInput = Record<string, string | string[] | undefined>;

const filterKeys = [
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

function readParam(params: SearchParamsInput, key: string) {
  const rawValue = params[key];

  if (Array.isArray(rawValue)) {
    return rawValue[0] ?? "";
  }

  return rawValue ?? "";
}

export function parseCarsFilters(searchParams: SearchParamsInput): CarsFilters {
  return {
    brand: readParam(searchParams, "brand"),
    category: (readParam(searchParams, "category") as CarCategory | "") ?? "",
    fuelType: readParam(searchParams, "fuelType"),
    maxMileage: readParam(searchParams, "maxMileage"),
    maxPrice: readParam(searchParams, "maxPrice"),
    maxYear: readParam(searchParams, "maxYear"),
    minPrice: readParam(searchParams, "minPrice"),
    minYear: readParam(searchParams, "minYear"),
    transmission: readParam(searchParams, "transmission"),
  };
}

export function createCarsSearchParams(filters: Partial<CarsFilters>) {
  const params = new URLSearchParams();

  filterKeys.forEach((key) => {
    const value = filters[key];

    if (typeof value === "string" && value.trim()) {
      params.set(key, value.trim());
    }
  });

  return params;
}

export function removeCarsFilter(filters: CarsFilters, key: keyof CarsFilters) {
  return createCarsSearchParams({
    ...filters,
    [key]: "",
  });
}

export function countActiveCarsFilters(filters: CarsFilters) {
  return filterKeys.reduce((count, key) => count + (filters[key] ? 1 : 0), 0);
}
