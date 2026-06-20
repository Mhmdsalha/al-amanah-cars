import Image from "next/image";
import Link from "next/link";
import { ArrowUpLeft } from "lucide-react";
import { Reveal } from "@/components/home/reveal";
import { SectionHeading } from "@/components/home/section-heading";

type CategoryCard = {
  count: number;
  href: string;
  image: string;
  key: string;
  subtitle: string;
  title: string;
};

type CategoryShowcaseProps = {
  categories: CategoryCard[];
};

export function CategoryShowcase({ categories }: CategoryShowcaseProps) {
  return (
    <section className="bg-navy-950 py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 md:px-8">
        <Reveal>
          <SectionHeading
            badge="تصنيفات مختارة"
            description="ابحث ضمن الفئة التي تناسب ذوقك أولاً، ثم انتقل إلى السيارات المتاحة داخلها."
            title="اختيارات مرتبة حسب أسلوب القيادة"
          />
        </Reveal>
        <div className="grid gap-5 lg:grid-cols-4">
          {categories.map((category, index) => (
            <Reveal delayMs={index * 70} key={category.key}>
              <Link
                className="group relative grid min-h-[340px] overflow-hidden rounded-2xl border border-white/10 bg-navy-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                href={category.href}
              >
                <Image
                  alt={category.title}
                  className="object-cover transition duration-500 ease-out group-hover:scale-105 motion-reduce:group-hover:scale-100"
                  fill
                  sizes="(min-width: 1280px) 21vw, (min-width: 768px) 50vw, 100vw"
                  src={category.image}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/25 to-transparent" />
                <div className="relative flex h-full flex-col justify-end p-5">
                  <div className="grid gap-3">
                    <p className="text-sm font-medium text-body-copy/70">{category.subtitle}</p>
                    <div className="flex items-end justify-between gap-4">
                      <h3 className="font-heading text-2xl font-bold text-white">{category.title}</h3>
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-white transition duration-300 ease-out group-hover:-translate-y-1 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0">
                        <ArrowUpLeft aria-hidden="true" size={20} />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
