import type { MetadataRoute } from "next";
import { getInventory } from "@/lib/data/inventory";
import { siteUrl } from "@/lib/site";

export const revalidate = 300;

const maxListedCars = 1000;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const cars = await getInventory(maxListedCars);

  return [
    ...["", "/cars", "/sell-your-car", "/estimate", "/compare", "/about", "/privacy"].map((path) => ({ url: `${siteUrl}${path}` })),
    ...cars.map((car) => ({ url: `${siteUrl}/cars/${car.id}` })),
  ];
}
