"use client";

import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toggleFavorite, useFavorites } from "@/lib/favorites";
import { cn } from "@/lib/utils/cn";

type FavoriteButtonProps = {
  carId: string;
  carTitle: string;
  className?: string;
  hasText?: boolean;
};

export function FavoriteButton({ carId, carTitle, className, hasText = false }: FavoriteButtonProps) {
  const isSaved = useFavorites()?.includes(carId) ?? false;
  const icon = <Heart aria-hidden="true" className={cn(isSaved && "fill-red-600 text-red-600")} size={20} />;
  const buttonProps = {
    "aria-label": `حفظ ${carTitle} في المفضلة`,
    "aria-pressed": isSaved,
    onClick: () => toggleFavorite(carId),
  };

  if (hasText) {
    return (
      <Button className={cn("rounded-full", className)} variant="outline" {...buttonProps}>
        {icon}
        {isSaved ? "محفوظة" : "احفظها"}
      </Button>
    );
  }

  return (
    <button
      className={cn(
        "inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy-950 shadow-lg transition hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 motion-reduce:hover:scale-100",
        className,
      )}
      type="button"
      {...buttonProps}
    >
      {icon}
    </button>
  );
}
