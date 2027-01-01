import type { CarCondition, CarSpecs, Estimate } from "./engine";

export type ReferenceModel = { brand: string; fuel: string; id: string; name: string };

/** What was understood from the visitor's description. Null means it was not mentioned. */
export type ReadSpecs = { [Key in keyof CarSpecs]: CarSpecs[Key] | null };

export type EstimateResponse = { estimate: Estimate | null };

export const conditionLabels: Record<CarCondition, string> = {
  excellent: "ممتازة",
  "very-good": "جيدة جدًا",
  good: "جيدة",
  "needs-work": "تحتاج صيانة",
};

export const maxDescriptionLength = 300;
export const maxMileage = 999_999;
export const firstYear = 2010;
export const lastYear = 2026;
