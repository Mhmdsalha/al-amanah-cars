import type { Car } from "@/lib/types/car";
import { createClient } from "@/lib/supabase/server";
import type { CarsFilters } from "@/lib/utils/car-filters";
import { searchCars, sortCars } from "@/lib/utils/search-cars";
import { seedCars } from "./seed-cars";

export type InventoryFilterOptions = {
  brands: string[];
  fuelTypes: string[];
  transmissions: string[];
};

const carSelectFields =
  "id,title,brand,category,year,mileage,price,fuel_type,transmission,color,condition,description,images,is_featured,created_at";

function hasSupabaseEnv() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}

function logInventoryError(source: string, error: unknown) {
  console.error(`[inventory] ${source} failed`, error);
}

function uniqueValues(values: string[]) {
  return Array.from(new Set(values.filter(Boolean)));
}

function parseNumber(value: string) {
  return value ? Number(value) : undefined;
}

function filterCars(cars: Car[], filters: CarsFilters) {
  const minPrice = parseNumber(filters.minPrice);
  const maxPrice = parseNumber(filters.maxPrice);
  const minYear = parseNumber(filters.minYear);
  const maxYear = parseNumber(filters.maxYear);
  const maxMileage = parseNumber(filters.maxMileage);

  return cars.filter((car) => {
    if (filters.brand && car.brand !== filters.brand) {
      return false;
    }

    if (filters.category && car.category !== filters.category) {
      return false;
    }

    if (filters.transmission && car.transmission !== filters.transmission) {
      return false;
    }

    if (filters.fuelType && car.fuel_type !== filters.fuelType) {
      return false;
    }

    if (typeof minPrice === "number" && car.price < minPrice) {
      return false;
    }

    if (typeof maxPrice === "number" && car.price > maxPrice) {
      return false;
    }

    if (typeof minYear === "number" && car.year < minYear) {
      return false;
    }

    if (typeof maxYear === "number" && car.year > maxYear) {
      return false;
    }

    if (typeof maxMileage === "number" && car.mileage > maxMileage) {
      return false;
    }

    return true;
  });
}

function seedFilterOptions(): InventoryFilterOptions {
  return {
    brands: uniqueValues(seedCars.map((car) => car.brand)),
    fuelTypes: uniqueValues(seedCars.map((car) => car.fuel_type)),
    transmissions: uniqueValues(seedCars.map((car) => car.transmission)),
  };
}

export async function getInventory(limit = 48): Promise<Car[]> {
  if (!hasSupabaseEnv()) {
    return seedCars.slice(0, limit);
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("cars")
      .select(carSelectFields)
      .order("created_at", { ascending: false })
      .limit(limit);

    if (error) {
      throw error;
    }

    return data as Car[];
  } catch (error) {
    logInventoryError("getInventory", error);
    return [];
  }
}

export async function getFilterOptions(): Promise<InventoryFilterOptions> {
  if (!hasSupabaseEnv()) {
    return seedFilterOptions();
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("cars")
      .select("brand,transmission,fuel_type")
      .order("created_at", { ascending: false })
      .limit(200);

    if (error) {
      throw error;
    }

    return {
      brands: uniqueValues(data.map((item) => item.brand)),
      fuelTypes: uniqueValues(data.map((item) => item.fuel_type)),
      transmissions: uniqueValues(data.map((item) => item.transmission)),
    };
  } catch (error) {
    logInventoryError("getFilterOptions", error);
    return { brands: [], fuelTypes: [], transmissions: [] };
  }
}

async function queryFilteredCars(filters: CarsFilters): Promise<Car[]> {
  if (!hasSupabaseEnv()) {
    return filterCars(seedCars, filters);
  }

  try {
    const supabase = await createClient();
    let query = supabase.from("cars").select(carSelectFields).order("created_at", { ascending: false });

    if (filters.brand) {
      query = query.eq("brand", filters.brand);
    }

    if (filters.category) {
      query = query.eq("category", filters.category);
    }

    if (filters.transmission) {
      query = query.eq("transmission", filters.transmission);
    }

    if (filters.fuelType) {
      query = query.eq("fuel_type", filters.fuelType);
    }

    const minPrice = parseNumber(filters.minPrice);
    const maxPrice = parseNumber(filters.maxPrice);
    const minYear = parseNumber(filters.minYear);
    const maxYear = parseNumber(filters.maxYear);
    const maxMileage = parseNumber(filters.maxMileage);

    if (typeof minPrice === "number") {
      query = query.gte("price", minPrice);
    }

    if (typeof maxPrice === "number") {
      query = query.lte("price", maxPrice);
    }

    if (typeof minYear === "number") {
      query = query.gte("year", minYear);
    }

    if (typeof maxYear === "number") {
      query = query.lte("year", maxYear);
    }

    if (typeof maxMileage === "number") {
      query = query.lte("mileage", maxMileage);
    }

    const { data, error } = await query;

    if (error) {
      throw error;
    }

    return data as Car[];
  } catch (error) {
    logInventoryError("getFilteredCars", error);
    return [];
  }
}

export async function getFilteredCars(filters: CarsFilters): Promise<Car[]> {
  const cars = await queryFilteredCars(filters);

  return sortCars(searchCars(cars, filters.q), filters.sort);
}

export async function getCarById(id: string): Promise<Car | null> {
  if (!hasSupabaseEnv()) {
    return seedCars.find((car) => car.id === id) ?? null;
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("cars")
      .select(carSelectFields)
      .eq("id", id)
      .maybeSingle();

    if (error) {
      throw error;
    }

    return data as Car | null;
  } catch (error) {
    logInventoryError("getCarById", error);
    return null;
  }
}

const uuidPattern = /^[\da-f]{8}(-[\da-f]{4}){3}-[\da-f]{12}$/i;

/** Returns the cars that still exist, in the order asked for, or null when they could not be loaded. */
export async function getCarsByIds(ids: string[]): Promise<Car[] | null> {
  let cars: Car[] = seedCars;

  if (hasSupabaseEnv()) {
    // One malformed id, such as an old demo id saved on a visitor's device, would fail the whole query.
    const validIds = ids.filter((id) => uuidPattern.test(id));

    if (!validIds.length) {
      return [];
    }

    try {
      const supabase = await createClient();
      const { data, error } = await supabase.from("cars").select(carSelectFields).in("id", validIds);

      if (error) {
        throw error;
      }

      cars = data as Car[];
    } catch (error) {
      logInventoryError("getCarsByIds", error);
      return null;
    }
  }

  return ids.flatMap((id) => cars.find((car) => car.id === id) ?? []);
}

export async function getRelatedCars(currentCar: Car, limit = 4) {
  const inventory = await getInventory(24);

  const relatedCars = inventory.filter((car) => {
    if (car.id === currentCar.id) {
      return false;
    }

    return car.category === currentCar.category || car.brand === currentCar.brand;
  });

  return (relatedCars.length ? relatedCars : inventory.filter((car) => car.id !== currentCar.id)).slice(0, limit);
}
