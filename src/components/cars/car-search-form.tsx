import Form from "next/form";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { CarsFilters } from "@/lib/utils/car-filters";
import { createCarsSearchParams } from "@/lib/utils/car-filters";

type CarSearchFormProps = {
  filters?: CarsFilters;
};

export function CarSearchForm({ filters }: CarSearchFormProps) {
  const otherFilters = filters ? Array.from(createCarsSearchParams({ ...filters, q: "" })) : [];

  return (
    <Form action="/cars" className="flex w-full items-center gap-2 rounded-2xl bg-white p-1.5 shadow-glass-soft" role="search">
      {otherFilters.map(([name, value]) => (
        <input key={name} name={name} type="hidden" value={value} />
      ))}
      <Search aria-hidden="true" className="ms-3 shrink-0 text-slate-500" size={19} />
      <input
        aria-label="ابحث عن سيارة"
        className="min-h-11 w-full min-w-0 bg-transparent px-1 text-base text-navy-950 outline-none placeholder:text-slate-500"
        defaultValue={filters?.q}
        enterKeyHint="search"
        key={filters?.q}
        maxLength={60}
        name="q"
        placeholder="ماركة، موديل، أو لون"
        type="search"
      />
      <Button className="shrink-0 rounded-xl px-5" type="submit">
        ابحث
      </Button>
    </Form>
  );
}
