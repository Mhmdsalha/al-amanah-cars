import type { Car } from "@/lib/types/car";
import { HomeSpotlightHero } from "@/components/hero/home-spotlight-hero";

type HeroSectionProps = {
  cars: Car[];
};

export function HeroSection({ cars }: HeroSectionProps) {
  return <HomeSpotlightHero cars={cars} />;
}
