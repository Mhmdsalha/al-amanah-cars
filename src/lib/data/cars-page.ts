import type { Car } from "@/lib/types/car";
import type { CarsFilters } from "@/lib/utils/car-filters";
import { type InventoryFilterOptions, getFilterOptions, getFilteredCars } from "./inventory";

type CarsPageData = {
  cars: Car[];
  options: InventoryFilterOptions;
};

export async function getCarsPageData(filters: CarsFilters): Promise<CarsPageData> {
  const [cars, options] = await Promise.all([getFilteredCars(filters), getFilterOptions()]);

  return { cars, options };
}
