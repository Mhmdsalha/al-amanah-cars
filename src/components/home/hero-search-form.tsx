"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";

type HeroSearchFormProps = {
  brands: string[];
};

const categories = [
  { label: "كل الفئات", value: "" },
  { label: "ألمانية", value: "german" },
  { label: "كورية", value: "korean" },
  { label: "كهربائية", value: "electric" },
];

export function HeroSearchForm({ brands }: HeroSearchFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function handleSubmit(formData: FormData) {
    const searchParams = new URLSearchParams();
    const entries = [
      ["brand", formData.get("brand")?.toString() ?? ""],
      ["category", formData.get("category")?.toString() ?? ""],
      ["maxPrice", formData.get("maxPrice")?.toString() ?? ""],
      ["minYear", formData.get("minYear")?.toString() ?? ""],
    ] as const;

    entries.forEach(([key, value]) => {
      if (value) {
        searchParams.set(key, value);
      }
    });

    startTransition(() => {
      router.push(searchParams.size ? `/cars?${searchParams.toString()}` : "/cars");
    });
  }

  return (
    <form
      action={handleSubmit}
      className="grid gap-3 rounded-2xl border border-white/10 bg-navy-900/95 p-3 shadow-2xl backdrop-blur md:grid-cols-[1.3fr_1fr_1fr_1fr_auto] md:items-center"
    >
      <label className="grid gap-2 text-start text-sm font-bold text-body-copy/75">
        الماركة
        <select
          className="min-h-12 rounded-xl border border-white/10 bg-navy-800 px-4 text-body-copy outline-none transition focus:border-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
          defaultValue=""
          name="brand"
        >
          <option value="">كل الماركات</option>
          {brands.map((brand) => (
            <option key={brand} value={brand}>
              {brand}
            </option>
          ))}
        </select>
      </label>
      <label className="grid gap-2 text-start text-sm font-bold text-body-copy/75">
        الفئة
        <select
          className="min-h-12 rounded-xl border border-white/10 bg-navy-800 px-4 text-body-copy outline-none transition focus:border-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
          defaultValue=""
          name="category"
        >
          {categories.map((category) => (
            <option key={category.value || "all"} value={category.value}>
              {category.label}
            </option>
          ))}
        </select>
      </label>
      <label className="grid gap-2 text-start text-sm font-bold text-body-copy/75">
        السعر الأعلى
        <input
          className="min-h-12 rounded-xl border border-white/10 bg-navy-800 px-4 text-body-copy outline-none transition placeholder:text-body-copy/45 focus:border-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
          inputMode="numeric"
          name="maxPrice"
          placeholder="مثال: 50000"
        />
      </label>
      <label className="grid gap-2 text-start text-sm font-bold text-body-copy/75">
        سنة الصنع
        <input
          className="min-h-12 rounded-xl border border-white/10 bg-navy-800 px-4 text-body-copy outline-none transition placeholder:text-body-copy/45 focus:border-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
          inputMode="numeric"
          name="minYear"
          placeholder="من سنة 2023"
        />
      </label>
      <Button className="min-h-12 rounded-xl px-6" disabled={isPending} type="submit">
        <Search aria-hidden="true" size={18} />
        {isPending ? "جاري البحث" : "ابحث الآن"}
      </Button>
    </form>
  );
}
