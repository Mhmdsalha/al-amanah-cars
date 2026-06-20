import type { Car } from "@/lib/types/car";

const newArrivalWindowMs = 14 * 24 * 60 * 60 * 1000;

export function isNewArrival(car: Pick<Car, "created_at" | "is_featured">) {
  if (car.is_featured) {
    return true;
  }

  const createdAt = new Date(car.created_at).getTime();

  if (!Number.isFinite(createdAt)) {
    return false;
  }

  return Date.now() - createdAt <= newArrivalWindowMs;
}
