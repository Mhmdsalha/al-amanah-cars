import type { Metadata } from "next";
import { CategoryShowcase } from "@/components/home/category-showcase";
import { FeaturedVehiclesSection } from "@/components/home/featured-vehicles-section";
import { HeroSection } from "@/components/home/hero-section";
import { LogoMarquee } from "@/components/home/logo-marquee";
import { NewArrivalsSection } from "@/components/home/new-arrivals-section";
import { StatsStrip } from "@/components/home/stats-strip";
import { FinalCtaBand } from "@/components/layout/final-cta-band";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { getHomepageData } from "@/lib/data/homepage";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// The dashboard refreshes this page after every change. This covers changes made elsewhere.
export const revalidate = 300;

export default async function HomePage() {
  const homepageData = await getHomepageData();
  const ctaImage =
    homepageData.newArrivals[1]?.images[0] ??
    homepageData.featuredCars[1]?.images[0] ??
    homepageData.categories[0]?.image;

  return (
    <>
      <Header />
      <main className="min-h-screen overflow-x-hidden bg-navy-950 text-body-copy">
        <HeroSection cars={homepageData.featuredCars} />
        <LogoMarquee brands={homepageData.brands} />
        <CategoryShowcase categories={homepageData.categories} />
        <NewArrivalsSection
          badge=""
          cars={homepageData.newArrivals}
          compact
          hideCardBadge
          hideCardBrand
          imageAspect="tall"
        />
        <NewArrivalsSection
          badge="كهرباء"
          cars={homepageData.electricCars}
          compact
          description="سيارات كهربائية جاهزة للمعاينة مع مدى عملي وتجهيزات حديثة."
          hideCardBadge
          hideCardBrand
          imageAspect="tall"
          title="السيارات الكهربائية"
        />
        <StatsStrip stats={homepageData.stats} />
        <FeaturedVehiclesSection cars={homepageData.featuredCars} />
        <FinalCtaBand image={ctaImage} />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
