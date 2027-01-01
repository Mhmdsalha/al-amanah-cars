import { toLatinDigits } from "./car-filters";

type FoundNumber = { unit: string; value: number };

export function findNumbers(text: string): FoundNumber[] {
  const normalized = toLatinDigits(text).replace(/(\d)[,٬](?=\d{3})/g, "$1");

  return Array.from(
    normalized.matchAll(/(\d+(?:\.\d+)?)\s*(ألف|الف|آلاف)?\s*(دينار|د\.أ|JOD|dinars?|كم|كيلو|km)?/gi),
    (match) => ({ unit: match[3] ?? "", value: Number(match[1]) * (match[2] ? 1000 : 1) }),
  );
}

/** Visitors are told not to share personal details. This removes the common ones anyway before Google sees them. */
export function removePersonalDetails(text: string) {
  return toLatinDigits(text)
    .replace(/[^\s@]+@[^\s@]+\.[^\s@]+/g, "[بريد محذوف]")
    .replace(/(?<!\d)(?:\+|0)\d(?:[\s-]?\d){7,13}(?!\d)/g, "[رقم محذوف]")
    .replace(/(?<!\d)7[789]\d{7}(?!\d)/g, "[رقم محذوف]");
}
