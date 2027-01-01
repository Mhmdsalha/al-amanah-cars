import priceReferences from "@/lib/data/price-references.json";
import { type CarSpecs, type PriceReference, estimatePrice, learnAdjustments } from "./engine";
import type { ReferenceModel } from "./types";

export const referenceModels: ReferenceModel[] = priceReferences.models;

const references = priceReferences.references as PriceReference[];
const adjustments = learnAdjustments(references);

export function estimateFromReferences(car: CarSpecs) {
  return estimatePrice(car, references, adjustments);
}
