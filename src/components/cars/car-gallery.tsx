"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils/cn";

type CarGalleryProps = {
  images: string[];
  title: string;
};

const arrowClassName =
  "absolute top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-navy-950/75 text-white transition hover:bg-navy-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500";

export function CarGallery({ images, title }: CarGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const hasManyImages = images.length > 1;

  function move(step: 1 | -1) {
    setActiveIndex((index) => (index + step + images.length) % images.length);
  }

  if (!images.length) {
    return (
      <div className="grid aspect-[16/10] place-items-center rounded-3xl bg-navy-900 text-sm font-bold text-body-copy/70">
        لا توجد صور لهذه السيارة
      </div>
    );
  }

  return (
    <section aria-label={`صور ${title}`} className="grid min-w-0 gap-3">
      <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-navy-900">
        <Image
          alt={hasManyImages ? `${title}، صورة ${activeIndex + 1} من ${images.length}` : title}
          className="object-cover"
          fill
          priority
          sizes="(min-width: 1280px) 720px, (min-width: 1024px) 58vw, 100vw"
          src={images[activeIndex]}
        />
        {hasManyImages ? (
          <>
            <button aria-label="الصورة السابقة" className={cn(arrowClassName, "right-3")} onClick={() => move(-1)} type="button">
              <ChevronRight aria-hidden="true" size={22} />
            </button>
            <button aria-label="الصورة التالية" className={cn(arrowClassName, "left-3")} onClick={() => move(1)} type="button">
              <ChevronLeft aria-hidden="true" size={22} />
            </button>
            <p aria-live="polite" className="absolute bottom-3 left-3 rounded-full bg-navy-950/75 px-3 py-1 text-sm font-bold text-white" dir="ltr">
              {activeIndex + 1} / {images.length}
            </p>
          </>
        ) : null}
      </div>

      {hasManyImages ? (
        <div className="no-scrollbar flex gap-3 overflow-x-auto p-1">
          {images.map((image, index) => (
            <button
              aria-label={`عرض الصورة ${index + 1}`}
              aria-pressed={index === activeIndex}
              className={cn(
                "relative aspect-[16/10] w-24 shrink-0 overflow-hidden rounded-xl transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 md:w-32",
                index === activeIndex ? "ring-2 ring-red-500" : "opacity-65 hover:opacity-100",
              )}
              key={image}
              onClick={() => setActiveIndex(index)}
              type="button"
            >
              <Image alt="" className="object-cover" fill sizes="128px" src={image} />
            </button>
          ))}
        </div>
      ) : null}
    </section>
  );
}
