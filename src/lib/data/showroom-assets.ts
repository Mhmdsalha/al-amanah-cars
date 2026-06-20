import type { CarCategory } from "@/lib/types/car";

export type BrandAsset = {
  height: number;
  logo: string;
  name: string;
  width: number;
};

export const brandAssets: Record<string, BrandAsset> = {
  "أودي": {
    height: 26,
    logo: "/brands/audi.svg",
    name: "Audi",
    width: 92,
  },
  "بورشه": {
    height: 22,
    logo: "/brands/porsche.svg",
    name: "Porsche",
    width: 116,
  },
  "تسلا": {
    height: 34,
    logo: "/brands/tesla.svg",
    name: "Tesla",
    width: 28,
  },
  "فولكسفاغن": {
    height: 30,
    logo: "/brands/volkswagen.svg",
    name: "Volkswagen",
    width: 30,
  },
  "كيا": {
    height: 24,
    logo: "/brands/kia.svg",
    name: "Kia",
    width: 74,
  },
  "مرسيدس": {
    height: 52,
    logo: "/brands/mercedes.svg",
    name: "Mercedes-Benz",
    width: 52,
  },
  "هيونداي": {
    height: 24,
    logo: "/brands/hyundai.svg",
    name: "Hyundai",
    width: 98,
  },
  "بي إم دبليو": {
    height: 34,
    logo: "/brands/bmw.svg",
    name: "BMW",
    width: 34,
  },
};

export const categoryImageMap: Record<CarCategory, string> = {
  electric: "/cars/porsche-taycan-4s.jpg",
  german: "/cars/bmw-m4-competition.jpg",
  korean: "/cars/kia-ev6-gt-line.jpg",
};

export const heroCustomerProfiles = [
  {
    image: "/people/customer-1.jpg",
    name: "سارة",
    note: "شراء واضح وسريع",
  },
  {
    image: "/people/customer-2.jpg",
    name: "محمود",
    note: "متابعة ممتازة",
  },
  {
    image: "/people/customer-3.jpg",
    name: "لينا",
    note: "شرح صريح للحالة",
  },
  {
    image: "/people/customer-4.jpg",
    name: "نور",
    note: "صور وتفاصيل دقيقة",
  },
];

export function getBrandAsset(brand: string) {
  return brandAssets[brand];
}
