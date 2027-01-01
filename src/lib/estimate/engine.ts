// This file has no runtime imports, so the tests can load it directly with Node.

export type CarCondition = "excellent" | "good" | "needs-work" | "very-good";

export type PriceReference = {
  condition: CarCondition;
  mileage: number;
  modelId: string;
  price: number;
  year: number;
};

export type CarSpecs = Omit<PriceReference, "price">;

export type Estimate = {
  /** The closest references first, with the prices they were listed at. */
  comparables: PriceReference[];
  confidence: "high" | "low" | "medium";
  high: number;
  low: number;
  price: number;
};

export const minComparables = 3;

const maxYearGap = 2;
// Beyond this distance from every comparable, the mileage adjustment is a guess.
const maxMileageGap = 50_000;
// Measured on the demo references: 10% each way contains the listed price for 87% of cars.
const minHalfRange = 0.1;
const maxHalfRange = 0.15;

const conditionLevels: CarCondition[] = ["very-good", "good", "needs-work"];

/** What each feature adds to the logarithm of the price. */
type Adjustments = number[];

// Order: year, mileage in 10,000 km, then one flag per condition below excellent.
function toFeatures(car: CarSpecs) {
  return [car.year, car.mileage / 10_000, ...conditionLevels.map((level) => (car.condition === level ? 1 : 0))];
}

function groupByModel(references: PriceReference[]) {
  const groups = new Map<string, PriceReference[]>();

  for (const reference of references) {
    groups.set(reference.modelId, [...(groups.get(reference.modelId) ?? []), reference]);
  }

  return [...groups.values()];
}

// Gaussian elimination. The tiny ridge keeps it solvable when a feature never varies.
function solve(matrix: number[][], values: number[]) {
  const size = values.length;
  const rows = matrix.map((row, index) => [
    ...row.map((cell, column) => (column === index ? cell + 1e-6 : cell)),
    values[index],
  ]);

  for (let pivot = 0; pivot < size; pivot += 1) {
    let best = pivot;

    for (let row = pivot + 1; row < size; row += 1) {
      if (Math.abs(rows[row][pivot]) > Math.abs(rows[best][pivot])) {
        best = row;
      }
    }

    [rows[pivot], rows[best]] = [rows[best], rows[pivot]];

    for (let row = 0; row < size; row += 1) {
      if (row !== pivot) {
        const factor = rows[row][pivot] / rows[pivot][pivot];
        rows[row] = rows[row].map((cell, column) => cell - factor * rows[pivot][column]);
      }
    }
  }

  return rows.map((row, index) => row[size] / row[index]);
}

/**
 * Learns from the references how year, mileage, and condition move the price.
 * Each model is compared with its own average, so expensive models do not distort the result.
 */
export function learnAdjustments(references: PriceReference[]): Adjustments {
  const size = conditionLevels.length + 2;
  const matrix = Array.from({ length: size }, () => Array<number>(size).fill(0));
  const values = Array<number>(size).fill(0);

  for (const group of groupByModel(references)) {
    const features = group.map(toFeatures);
    const prices = group.map((reference) => Math.log(reference.price));
    const featureMeans = features[0].map((_, column) => features.reduce((sum, row) => sum + row[column], 0) / group.length);
    const priceMean = prices.reduce((sum, price) => sum + price, 0) / group.length;

    features.forEach((row, index) => {
      const centered = row.map((cell, column) => cell - featureMeans[column]);

      for (let first = 0; first < size; first += 1) {
        values[first] += centered[first] * (prices[index] - priceMean);

        for (let second = 0; second < size; second += 1) {
          matrix[first][second] += centered[first] * centered[second];
        }
      }
    });
  }

  return solve(matrix, values);
}

function weightedMedian(items: Array<{ value: number; weight: number }>) {
  const sorted = [...items].sort((first, second) => first.value - second.value);
  const half = sorted.reduce((sum, item) => sum + item.weight, 0) / 2;
  let passed = 0;

  for (const [index, item] of sorted.entries()) {
    passed += item.weight;

    if (Math.abs(passed - half) < 1e-9 && sorted[index + 1]) {
      return (item.value + sorted[index + 1].value) / 2;
    }

    if (passed > half) {
      return item.value;
    }
  }

  return sorted[sorted.length - 1].value;
}

const roundPrice = (price: number) => Math.round(price / 100) * 100;

/** Returns null when there are too few similar cars to support a number. */
export function estimatePrice(
  car: CarSpecs,
  references: PriceReference[],
  adjustments: Adjustments = learnAdjustments(references),
): Estimate | null {
  const similar = references.filter(
    (reference) => reference.modelId === car.modelId && Math.abs(reference.year - car.year) <= maxYearGap,
  );

  if (similar.length < minComparables) {
    return null;
  }

  const mileages = similar.map((reference) => reference.mileage);

  if (car.mileage > Math.max(...mileages) + maxMileageGap) {
    return null;
  }

  const carFeatures = toFeatures(car);
  const compared = similar
    .map((reference) => {
      const features = toFeatures(reference);
      const change = adjustments.reduce((sum, effect, index) => sum + effect * (carFeatures[index] - features[index]), 0);
      const distance =
        Math.abs(reference.year - car.year) +
        Math.abs(reference.mileage - car.mileage) / 30_000 +
        (reference.condition === car.condition ? 0 : 0.5);

      return { reference, value: reference.price * Math.exp(change), weight: 1 / (1 + distance) };
    })
    .sort((first, second) => second.weight - first.weight);

  const price = weightedMedian(compared);
  const spread = weightedMedian(compared.map(({ value, weight }) => ({ value: Math.abs(value / price - 1), weight })));
  const halfRange = Math.min(maxHalfRange, Math.max(minHalfRange, spread * 2));
  const isWellSupported = compared.length >= 6 && spread <= 0.05;

  return {
    comparables: compared.map(({ reference }) => reference),
    confidence: isWellSupported ? "high" : compared.length >= 5 && spread <= 0.08 ? "medium" : "low",
    high: roundPrice(price * (1 + halfRange)),
    low: roundPrice(price * (1 - halfRange)),
    price: roundPrice(price),
  };
}
