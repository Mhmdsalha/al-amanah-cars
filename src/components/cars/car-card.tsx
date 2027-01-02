import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Flag, MessageCircle, Sparkles, Zap } from "lucide-react";
import { FavoriteButton } from "@/components/favorites/favorite-button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { Car } from "@/lib/types/car";
import { cn } from "@/lib/utils/cn";
import { formatPrice } from "@/lib/utils/format-price";
import { isNewArrival } from "@/lib/utils/is-new-arrival";
import { createWhatsAppLink } from "@/lib/utils/whatsapp-link";

type CarCardProps = {
  car: Car;
  className?: string;
  hideBadge?: boolean;
  hideBrand?: boolean;
  imageAspect?: "standard" | "tall";
  size?: "default" | "compact";
};

const categoryBadgeContent = {
  electric: { icon: Zap, label: "كهربائية" },
  german: { icon: Flag, label: "ألمانية" },
  korean: { icon: Sparkles, label: "كورية" },
} as const;

function buildBadgeContent(car: Car) {
  if (car.category !== "korean" && isNewArrival(car)) {
    return { icon: Sparkles, label: "وصلت حديثا" };
  }

  if (car.is_featured) {
    return { icon: Sparkles, label: "اختيار مميز" };
  }

  return categoryBadgeContent[car.category];
}

export function CarCard({
  car,
  className,
  hideBadge = false,
  hideBrand = false,
  imageAspect = "standard",
  size = "default",
}: CarCardProps) {
  const primaryImage = car.images[0];
  const badgeContent = buildBadgeContent(car);
  const BadgeIcon = badgeContent.icon;
  const whatsappHref = createWhatsAppLink(car.title);
  const isCompact = size === "compact";
  const imageAspectClass = isCompact
    ? imageAspect === "tall"
      ? "aspect-[6/5]"
      : "aspect-[16/10]"
    : imageAspect === "tall"
      ? "aspect-[4/5]"
      : "aspect-[5/4]";
  const titleBlockClass = hideBrand
    ? isCompact
      ? "min-h-[3.4rem]"
      : "md:min-h-[4rem]"
    : isCompact
      ? "min-h-[4.35rem]"
      : "md:min-h-[4.75rem]";

  return (
    <Card
      className={cn(
        "group relative grid h-full grid-rows-[1fr_auto] overflow-hidden rounded-[calc(var(--radius)+0.125rem)] border-white/10 bg-[linear-gradient(180deg,_rgba(22,34,59,0.98)_0%,_rgba(11,18,32,0.98)_100%)] text-start transition duration-300 ease-out hover:-translate-y-1 hover:shadow-red-soft motion-reduce:hover:translate-y-0",
        isCompact ? "min-h-[27rem]" : "min-h-[33rem]",
        className,
      )}
    >
      <Link
        className="grid h-full gap-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
        href={`/cars/${car.id}`}
      >
        <CardContent className={cn("grid h-full content-start", isCompact ? "gap-4 p-4" : "gap-5 p-5")}>
          <div className={cn("relative overflow-hidden rounded-[calc(var(--radius)-0.125rem)] bg-navy-950", imageAspectClass)}>
            {primaryImage ? (
              <Image
                alt={car.title}
                className="object-cover transition duration-500 ease-out group-hover:scale-105 motion-reduce:group-hover:scale-100"
                fill
                sizes="(min-width: 1280px) 24vw, (min-width: 768px) 32vw, 100vw"
                src={primaryImage}
              />
            ) : (
              <div className="grid h-full place-items-center bg-gradient-to-br from-navy-950 to-navy-800 text-sm font-bold text-body-copy/70">
                صورة السيارة
              </div>
            )}

            {car.status === "reserved" ? (
              <Badge className="absolute right-4 top-4 z-10 rounded-full px-4 py-2 text-sm font-bold" variant="featured">
                محجوزة
              </Badge>
            ) : !hideBadge ? (
              <Badge className="absolute right-4 top-4 inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-sm font-bold shadow-glass-soft" variant="new">
                <BadgeIcon aria-hidden="true" size={14} />
                {badgeContent.label}
              </Badge>
            ) : null}

            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy-950/82 to-transparent" />
          </div>

          <div className={cn("grid", isCompact ? "gap-3" : "gap-4")}>
            <div className={cn("grid content-start gap-2", titleBlockClass)}>
              <div className="flex min-w-0 items-start gap-3">
                <span
                  aria-hidden="true"
                  className={cn("shrink-0 rounded-full bg-red-600", isCompact ? "mt-2.5 h-2 w-2" : "mt-3 h-2.5 w-2.5")}
                />
                <h3
                  className={cn(
                    "line-clamp-2 break-words font-heading font-bold leading-[1.32] text-white",
                    isCompact ? "min-h-[3.35rem] text-xl" : "text-2xl md:min-h-[4rem]",
                  )}
                >
                  {car.title}
                </h3>
              </div>
              {hideBrand ? null : <p className="text-sm font-bold text-red-500">{car.brand}</p>}
            </div>

            <div className="h-px w-16 bg-white/12" />

            <div className={cn("grid grid-cols-3 gap-2 text-center text-body-copy/70", isCompact ? "text-xs" : "text-sm")}>
              <div className={cn("rounded-[calc(var(--radius)-0.45rem)] border border-white/10 px-2", isCompact ? "py-1.5" : "py-2")}>
                <p className="text-xs text-body-copy/70">الموديل</p>
                <p className="mt-1 font-bold text-white" dir="ltr">
                  {car.year}
                </p>
              </div>
              <div className={cn("rounded-[calc(var(--radius)-0.45rem)] border border-white/10 px-2", isCompact ? "py-1.5" : "py-2")}>
                <p className="text-xs text-body-copy/70">الممشى</p>
                <p className="mt-1 font-bold text-white" dir="ltr">
                  {car.mileage.toLocaleString("en-US")}
                </p>
              </div>
              <div className={cn("rounded-[calc(var(--radius)-0.45rem)] border border-white/10 px-2", isCompact ? "py-1.5" : "py-2")}>
                <p className="text-xs text-body-copy/70">الوقود</p>
                <p className="mt-1 truncate font-bold text-white">{car.fuel_type}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Link>

      <FavoriteButton
        carId={car.id}
        carTitle={car.title}
        className={cn("absolute z-10", isCompact ? "left-6 top-6" : "left-7 top-7")}
      />

      <CardFooter className={cn("mt-auto grid border-t border-white/10", isCompact ? "gap-3 px-4 py-3" : "gap-4 px-5 py-4")}>
        <div className="flex items-end justify-between gap-4">
          <div className="grid gap-1">
            <p className="text-xs font-bold text-body-copy/70">السعر الحالي</p>
            <p className={cn("whitespace-nowrap font-bold text-red-500", isCompact ? "text-xl" : "text-2xl")} dir="ltr">
              {formatPrice(car.price)}
            </p>
          </div>

          <Link
            className={cn(
              "inline-flex items-center justify-center gap-2 rounded-full bg-white px-4 text-sm font-bold text-navy-950 transition hover:bg-light-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600",
              isCompact ? "min-h-10" : "min-h-11",
            )}
            href={`/cars/${car.id}`}
          >
            التفاصيل
            <ArrowUpRight aria-hidden="true" className="rtl:[transform:scaleX(-1)]" size={16} />
          </Link>
        </div>

        <a
          aria-label={`استفسار واتساب عن ${car.title}`}
          className={cn(
            "inline-flex items-center justify-center gap-2 rounded-full border border-[#25D366]/35 px-4 text-sm font-bold text-[#25D366] transition hover:border-[#25D366] hover:bg-[#25D366]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600",
            isCompact ? "min-h-10" : "min-h-11",
          )}
          href={whatsappHref}
          rel="noreferrer"
          target="_blank"
        >
          <MessageCircle aria-hidden="true" size={18} />
          استفسار واتساب
        </a>
      </CardFooter>
    </Card>
  );
}

export function CarCardSkeleton({ className }: { className?: string }) {
  return (
    <Card
      aria-label="جار تحميل السيارة"
      className={cn("grid min-h-[33rem] rounded-[calc(var(--radius)+0.125rem)] border-white/10 bg-navy-900/96", className)}
    >
      <CardContent className="grid gap-5 p-5">
        <Skeleton className="aspect-[5/4] rounded-[calc(var(--radius)-0.125rem)]" />

        <div className="grid gap-4">
          <div className="flex items-center gap-3">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-2.5 w-2.5 rounded-full" />
          </div>
          <Skeleton className="h-px w-16" />
          <div className="grid grid-cols-3 gap-2">
            <Skeleton className="h-16 rounded-[calc(var(--radius)-0.45rem)]" />
            <Skeleton className="h-16 rounded-[calc(var(--radius)-0.45rem)]" />
            <Skeleton className="h-16 rounded-[calc(var(--radius)-0.45rem)]" />
          </div>
        </div>
      </CardContent>

      <CardFooter className="mt-auto grid gap-4 border-t border-white/10 px-5 py-4">
        <div className="flex items-center justify-between gap-4">
          <Skeleton className="h-9 w-28" />
          <Skeleton className="h-11 w-24 rounded-full" />
        </div>
        <Skeleton className="h-11 rounded-full" />
      </CardFooter>
    </Card>
  );
}
