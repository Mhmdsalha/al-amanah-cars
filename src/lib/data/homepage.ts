import type { Car, CarCategory } from "@/lib/types/car";
import { createClient } from "@/lib/supabase/server";
import { isNewArrival } from "@/lib/utils/is-new-arrival";
import { getInventory } from "./inventory";
import { seedCars } from "./seed-cars";
import { categoryImageMap } from "./showroom-assets";

type CategoryCard = {
  count: number;
  href: string;
  image: string;
  key: string;
  subtitle: string;
  title: string;
};

type HomepageStat = {
  label: string;
  suffix?: string;
  value: number;
};

export type HomepageData = {
  brands: string[];
  categories: CategoryCard[];
  electricCars: Car[];
  featuredCars: Car[];
  newArrivals: Car[];
  stats: HomepageStat[];
};

const categoryContent: Record<
  CarCategory,
  { subtitle: string; title: string }
> = {
  electric: {
    subtitle: "هدوء، عزم فوري، وتقنيات حديثة",
    title: "السيارات الكهربائية",
  },
  german: {
    subtitle: "فخامة ألمانية وأداء دقيق",
    title: "السيارات الألمانية",
  },
  korean: {
    subtitle: "قيمة عالية وتجهيزات ذكية",
    title: "السيارات الكورية",
  },
};

const defaultBrands = [
  "مرسيدس",
  "بي إم دبليو",
  "أودي",
  "بورشه",
  "كيا",
  "هيونداي",
  "تسلا",
  "فولكسفاغن",
];

function hasSupabaseEnv() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}

async function getCategoryCounts() {
  if (!hasSupabaseEnv()) {
    return seedCars.reduce<Record<CarCategory, number>>(
      (accumulator, car) => {
        accumulator[car.category] += 1;
        return accumulator;
      },
      { electric: 0, german: 0, korean: 0 },
    );
  }

  try {
    const supabase = await createClient();
    const results = await Promise.all(
      (["german", "korean", "electric"] as CarCategory[]).map(async (category) => {
        const { count } = await supabase
          .from("cars")
          .select("*", { count: "exact", head: true })
          .eq("category", category);

        return [category, count ?? 0] as const;
      }),
    );

    return results.reduce<Record<CarCategory, number>>(
      (accumulator, [category, count]) => {
        accumulator[category] = count;
        return accumulator;
      },
      { electric: 0, german: 0, korean: 0 },
    );
  } catch {
    return seedCars.reduce<Record<CarCategory, number>>(
      (accumulator, car) => {
        accumulator[car.category] += 1;
        return accumulator;
      },
      { electric: 0, german: 0, korean: 0 },
    );
  }
}

export async function getHomepageData(): Promise<HomepageData> {
  const inventory = await getInventory();
  const categoryCounts = await getCategoryCounts();

  const newArrivals = inventory.filter(isNewArrival).slice(0, 8);
  const electricCars = inventory
    .filter((car) => car.category === "electric" || car.fuel_type === "\u0643\u0647\u0631\u0628\u0627\u0621")
    .slice(0, 8);
  const featuredCars = inventory.filter((car) => car.is_featured).slice(0, 8);
  const brands = Array.from(new Set(inventory.map((car) => car.brand))).slice(0, 8);

  const categories: CategoryCard[] = [
    {
      count: categoryCounts.german,
      href: "/cars?category=german",
      image: categoryImageMap.german,
      key: "german",
      subtitle: categoryContent.german.subtitle,
      title: categoryContent.german.title,
    },
    {
      count: categoryCounts.korean,
      href: "/cars?category=korean",
      image: categoryImageMap.korean,
      key: "korean",
      subtitle: categoryContent.korean.subtitle,
      title: categoryContent.korean.title,
    },
    {
      count: categoryCounts.electric,
      href: "/cars?category=electric",
      image: categoryImageMap.electric,
      key: "electric",
      subtitle: categoryContent.electric.subtitle,
      title: categoryContent.electric.title,
    },
    {
      count: newArrivals.length || Math.min(inventory.length, 8),
      href: "/cars",
      image: newArrivals[0]?.images[0] ?? inventory[0]?.images[0] ?? "",
      key: "arrivals",
      subtitle: "أحدث السيارات التي وصلت للمعرض",
      title: "وصل حديثاً",
    },
  ];

  const visibleFeaturedCars = featuredCars.length ? featuredCars : inventory.slice(0, 8);
  const visibleNewArrivals = newArrivals.length ? newArrivals : inventory.slice(0, 8);
  const visibleElectricCars = electricCars.length
    ? electricCars
    : inventory.filter((car) => car.fuel_type === "كهرباء").slice(0, 8);
  const visibleBrands = brands.length ? brands : defaultBrands;

  return {
    brands: visibleBrands,
    categories,
    electricCars: visibleElectricCars,
    featuredCars: visibleFeaturedCars,
    newArrivals: visibleNewArrivals,
    stats: [
      { label: "سيارات مباعة", suffix: "+", value: 2500 },
      { label: "سنوات خبرة", suffix: "+", value: 15 },
      { label: "عملاء سعداء", suffix: "+", value: 1200 },
      { label: "ماركات متوفرة", suffix: "+", value: visibleBrands.length },
    ],
  };
}
