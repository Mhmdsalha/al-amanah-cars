import { CarCardSkeleton } from "@/components/cars/car-card";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";

export default function CarsLoading() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-navy-950 text-body-copy">
        <section className="mx-auto max-w-7xl px-4 pb-5 pt-5 md:pb-10 md:pt-10 md:px-8">
          <div className="glass-panel min-h-[9rem] rounded-[calc(var(--radius)+0.75rem)]" />
        </section>

        <section className="relative z-10 overflow-hidden rounded-b-[2.25rem] rounded-t-[2.25rem] bg-light-surface py-10 text-navy-950 md:rounded-b-[3.25rem] md:rounded-t-[3.25rem]">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 md:px-8 lg:grid-cols-[280px_1fr]">
            <div className="hidden min-h-[26rem] border border-slate-200 bg-white rounded-[calc(var(--radius)+0.25rem)] lg:block" />
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <CarCardSkeleton key={index} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
