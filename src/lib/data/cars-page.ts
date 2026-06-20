import type { Car } from "@/lib/types/car";
import type { CarsFilters } from "@/lib/utils/car-filters";
import {
  type InventoryFilterOptions,
  getFilterOptions,
  getFilteredCars,
  getInventory,
  getInventoryCount,
} from "./inventory";

type CarsPageData = {
  cars: Car[];
  featuredCars: Car[];
  inventoryCount: number;
  options: InventoryFilterOptions;
};

export async function getCarsPageData(filters: CarsFilters): Promise<CarsPageData> {
  const [filteredCars, options, inventoryCount, inventory] = await Promise.all([
    getFilteredCars(filters),
    getFilterOptions(),
    getInventoryCount(),
    getInventory(18),
  ]);
  const hasActiveFilters = Object.values(filters).some((value) => Boolean(value));
  const cars = filteredCars.length || hasActiveFilters ? filteredCars : inventory;

  return {
    cars,
    featuredCars: inventory.filter((car) => car.is_featured).slice(0, 4),
    inventoryCount,
    options,
  };
}
