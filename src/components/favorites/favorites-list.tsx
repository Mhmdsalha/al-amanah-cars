"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { CarCard, CarCardSkeleton } from "@/components/cars/car-card";
import { Button } from "@/components/ui/button";
import { removeFavorites, useFavorites } from "@/lib/favorites";
import type { Car } from "@/lib/types/car";
import { cn } from "@/lib/utils/cn";
import { createCompareHref, maxComparedCars } from "@/lib/utils/compare";

const gridClassName = "grid gap-5 md:grid-cols-2 xl:grid-cols-3";

async function fetchCars(carIds: string[], signal: AbortSignal): Promise<Car[]> {
  const response = await fetch(`/api/cars?ids=${carIds.map(encodeURIComponent).join(",")}`, { signal });

  if (!response.ok) {
    throw new Error("Cars request failed");
  }

  return (await response.json()).cars;
}

export function FavoritesList() {
  const favorites = useFavorites();
  const [loadedCars, setLoadedCars] = useState<Car[]>([]);
  const [hasFailed, setHasFailed] = useState(false);
  const [hasRemovedCars, setHasRemovedCars] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [selection, setSelection] = useState<string[] | null>(null);

  // Cars already on the page are not fetched again when another one is removed.
  const missingIds = (favorites ?? []).filter((id) => !loadedCars.some((car) => car.id === id)).join(",");

  useEffect(() => {
    if (!missingIds) {
      return;
    }

    const controller = new AbortController();
    const requestedIds = missingIds.split(",");

    setHasFailed(false);
    fetchCars(requestedIds, controller.signal)
      .then((cars) => {
        const soldIds = requestedIds.filter((id) => !cars.some((car) => car.id === id));

        setLoadedCars((current) => [...current, ...cars]);

        if (soldIds.length) {
          setHasRemovedCars(true);
          removeFavorites(soldIds);
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setHasFailed(true);
        }
      });

    return () => controller.abort();
  }, [attempt, missingIds]);

  const removedNotice = hasRemovedCars ? (
    <p className="rounded-2xl border border-slate-200 bg-white p-4 text-sm font-bold leading-7 text-slate-700" role="status">
      أزلنا من مفضلتك سيارات لم تعد معروضة.
    </p>
  ) : null;

  if (hasFailed && missingIds) {
    return (
      <div className="grid justify-items-center gap-4 py-16 text-center" role="alert">
        <p className="text-base font-bold leading-8">ما قدرنا نحمّل سياراتك المحفوظة. هي ما زالت محفوظة على جهازك.</p>
        <Button className="rounded-full px-6" onClick={() => setAttempt(attempt + 1)}>
          جرّب مرة ثانية
        </Button>
      </div>
    );
  }

  if (!favorites || missingIds) {
    return (
      <div aria-busy="true" className={gridClassName}>
        <CarCardSkeleton />
        <CarCardSkeleton className="hidden md:grid" />
        <CarCardSkeleton className="hidden xl:grid" />
      </div>
    );
  }

  if (!favorites.length) {
    return (
      <div className="grid gap-6">
        {removedNotice}
        <div className="grid justify-items-center gap-4 rounded-[calc(var(--radius)+0.25rem)] border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
          <Heart aria-hidden="true" className="text-red-600" size={36} />
          <h2 className="font-heading text-2xl font-bold">لم تحفظ أي سيارة بعد</h2>
          <p className="max-w-md text-base leading-8 text-slate-600">اضغط على القلب في أي سيارة تعجبك، وستجدها هنا لتقارن بينها.</p>
          <Button asChild className="rounded-full px-6">
            <Link href="/cars">تصفّح السيارات</Link>
          </Button>
        </div>
      </div>
    );
  }

  const cars = favorites.flatMap((id) => loadedCars.find((car) => car.id === id) ?? []);
  // With few cars the visitor most likely wants all of them compared.
  const selectedIds = (selection ?? (cars.length <= maxComparedCars ? favorites : [])).filter((id) => favorites.includes(id));
  const canCompare = selectedIds.length >= 2;

  return (
    <div className="grid gap-5">
      {removedNotice}

      <div className="sticky top-20 z-20 -mx-4 flex items-center gap-3 border-b border-slate-200 bg-light-surface px-4 py-3 md:mx-0 md:px-0">
        <p className="me-auto text-sm font-bold leading-6 text-slate-700">
          {cars.length === 1
            ? "احفظ سيارة ثانية لتقارن بينهما."
            : canCompare
              ? `المختارة للمقارنة: ${selectedIds.length}`
              : `اختر سيارتين أو ${maxComparedCars} للمقارنة.`}
        </p>
        {canCompare ? (
          <Button asChild className="rounded-full px-6">
            <Link href={createCompareHref(selectedIds)}>قارن بينها</Link>
          </Button>
        ) : null}
      </div>

      <ul className={gridClassName}>
        {cars.map((car) => {
          const isSelected = selectedIds.includes(car.id);
          const isDisabled = !isSelected && selectedIds.length >= maxComparedCars;

          return (
            <li className="grid grid-rows-[1fr_auto] gap-2" key={car.id}>
              <CarCard car={car} className="min-h-0" hideBadge hideBrand />
              {cars.length > 1 ? (
                <label
                  className={cn(
                    "flex min-h-11 items-center gap-3 rounded-full px-3 text-sm font-bold",
                    isDisabled ? "text-slate-500" : "cursor-pointer",
                  )}
                >
                  <input
                    checked={isSelected}
                    className="h-5 w-5 accent-red-600"
                    disabled={isDisabled}
                    onChange={() =>
                      setSelection(isSelected ? selectedIds.filter((id) => id !== car.id) : [...selectedIds, car.id])
                    }
                    type="checkbox"
                  />
                  <span>
                    أضفها للمقارنة<span className="sr-only">: {car.title}</span>
                  </span>
                </label>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
