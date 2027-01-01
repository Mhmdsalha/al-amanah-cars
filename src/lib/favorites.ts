"use client";

import { useSyncExternalStore } from "react";

const storageKey = "al-amanah:favorites";
const noFavorites: string[] = [];

export const maxFavorites = 50;

const listeners = new Set<() => void>();
// Also keeps favorites for the visit when the browser blocks storage.
let favorites: string[] | null = null;

function readStorage() {
  try {
    const stored: unknown = JSON.parse(window.localStorage.getItem(storageKey) ?? "[]");

    return Array.isArray(stored) ? stored.filter((id) => typeof id === "string").slice(0, maxFavorites) : noFavorites;
  } catch {
    return noFavorites;
  }
}

function getFavorites() {
  favorites ??= readStorage();

  return favorites;
}

function setFavorites(carIds: string[]) {
  favorites = carIds.slice(0, maxFavorites);

  try {
    window.localStorage.setItem(storageKey, JSON.stringify(favorites));
  } catch {
    // Storage is blocked or full.
  }

  listeners.forEach((listener) => listener());
}

// The browser sends this event to the other open tabs only.
function handleStorage(event: StorageEvent) {
  if (event.key === storageKey || event.key === null) {
    favorites = readStorage();
    listeners.forEach((listener) => listener());
  }
}

function subscribe(listener: () => void) {
  if (!listeners.size) {
    window.addEventListener("storage", handleStorage);
  }

  listeners.add(listener);

  return () => {
    listeners.delete(listener);

    if (!listeners.size) {
      window.removeEventListener("storage", handleStorage);
      // Changes made in other tabs are missed from here on, so the next reader starts from storage.
      favorites = null;
    }
  };
}

export function toggleFavorite(carId: string) {
  const current = getFavorites();

  setFavorites(current.includes(carId) ? current.filter((id) => id !== carId) : [carId, ...current]);
}

export function removeFavorites(carIds: string[]) {
  setFavorites(getFavorites().filter((id) => !carIds.includes(id)));
}

/** Saved car ids, newest first. Null on the server and during hydration, before storage can be read. */
export function useFavorites() {
  return useSyncExternalStore<string[] | null>(subscribe, getFavorites, () => null);
}
