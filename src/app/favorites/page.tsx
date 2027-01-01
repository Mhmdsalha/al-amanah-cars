import type { Metadata } from "next";
import { FavoritesList } from "@/components/favorites/favorites-list";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";

export const metadata: Metadata = {
  alternates: { canonical: "/favorites" },
  description: "السيارات التي حفظتها من معرض الأمانة.",
  // The content is different for every visitor.
  robots: { index: false },
  title: "المفضلة",
};

export default function FavoritesPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-navy-950 pt-8 text-body-copy md:pt-12">
        <div className="mx-auto grid max-w-7xl gap-2 px-4 pb-8 md:px-8 md:pb-12">
          <h1 className="font-heading text-4xl font-bold leading-tight text-white md:text-5xl">المفضلة</h1>
          <p className="text-base leading-8 text-body-copy/76">سياراتك محفوظة على هذا الجهاز فقط، بدون حساب.</p>
        </div>
        <section className="min-h-[60vh] rounded-t-[1.75rem] bg-light-surface pb-16 pt-5 text-navy-950 md:rounded-t-[3.25rem] md:pt-10">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <FavoritesList />
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
