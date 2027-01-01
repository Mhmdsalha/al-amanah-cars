"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useFavorites } from "@/lib/favorites";

export function FavoritesLink() {
  const count = useFavorites()?.length ?? 0;

  return (
    <Link
      aria-label={count ? `المفضلة، عدد السيارات: ${count}` : "المفضلة"}
      className="relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/5 text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
      href="/favorites"
    >
      <Heart aria-hidden="true" size={20} />
      {count ? (
        <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-xs font-bold leading-none">
          {count}
        </span>
      ) : null}
    </Link>
  );
}
