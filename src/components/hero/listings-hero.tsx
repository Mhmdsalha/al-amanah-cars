import { CarSearchForm } from "@/components/cars/car-search-form";
import { PriceChips } from "@/components/cars/price-chips";
import type { CarsFilters } from "@/lib/utils/car-filters";

type ListingsHeroProps = {
  filters: CarsFilters;
};

export function ListingsHero({ filters }: ListingsHeroProps) {
  return (
    <section className="bg-[linear-gradient(180deg,_#0B1220_0%,_#101A2E_100%)] pb-5 pt-5 md:pb-10 md:pt-10">
      <div className="mx-auto grid max-w-7xl gap-3 px-4 md:gap-5 md:px-8">
        <h1 className="font-heading text-2xl font-bold leading-[1.4] text-white md:text-4xl">السيارات المتاحة</h1>
        <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-6">
          <CarSearchForm filters={filters} />
          <PriceChips filters={filters} />
        </div>
      </div>
    </section>
  );
}
