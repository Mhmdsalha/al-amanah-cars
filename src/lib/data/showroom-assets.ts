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
    image: "/people/arab-client-family.jpg",
    name: "عائلة أبو خالد",
    note: "تسليم مفاتيح بثقة",
  },
  {
    image: "/people/arab-client-business.jpg",
    name: "مريم",
    note: "اختيار مهني واضح",
  },
  {
    image: "/people/arab-client-electric.jpg",
    name: "ليان وراشد",
    note: "تجربة كهربائية حديثة",
  },
  {
    image: "/people/arab-client-detail.jpg",
    name: "سامي",
    note: "مقارنة تفاصيل دقيقة",
  },
];

export function getBrandAsset(brand: string) {
  return brandAssets[brand];
}
