import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { estimatePrice, learnAdjustments } from "../src/lib/estimate/engine.ts";

const { models, references } = JSON.parse(
  readFileSync(new URL("../src/lib/data/price-references.json", import.meta.url), "utf8"),
);
const car = { condition: "very-good", mileage: 60000, modelId: "kia-sportage", year: 2021 };
const estimate = (changes) => estimatePrice({ ...car, ...changes }, references);

test("each hidden car is estimated from the others within 10% on average", (context) => {
  const results = references.map((hidden) => {
    const others = references.filter((reference) => reference !== hidden);
    return { hidden, result: estimatePrice(hidden, others, learnAdjustments(others)) };
  });
  const answered = results.filter(({ result }) => result);
  const errors = answered.map(({ hidden, result }) => Math.abs(result.price / hidden.price - 1)).sort((a, b) => a - b);
  const mean = errors.reduce((sum, error) => sum + error, 0) / errors.length;
  const percent = (value) => `${(value * 100).toFixed(1)}%`;
  const inRange = ({ hidden, result }) => hidden.price >= result.low && hidden.price <= result.high;

  context.diagnostic(`answered ${answered.length} of ${references.length}`);
  context.diagnostic(`mean error ${percent(mean)}, median ${percent(errors[errors.length >> 1])}, 90% of cars within ${percent(errors[Math.floor(errors.length * 0.9)])}, worst ${percent(errors.at(-1))}`);
  context.diagnostic(`price inside the shown range: ${percent(answered.filter(inRange).length / answered.length)}`);

  for (const level of ["high", "medium", "low"]) {
    const group = answered.filter(({ result }) => result.confidence === level);
    const groupMean = group.reduce((sum, { hidden, result }) => sum + Math.abs(result.price / hidden.price - 1), 0) / group.length;
    context.diagnostic(`${level}: ${group.length} cars, mean error ${percent(groupMean)}, in range ${percent(group.filter(inRange).length / group.length)}`);
  }

  assert.ok(mean <= 0.1);
  assert.ok(answered.length / references.length >= 0.9);
});

test("newer, less driven, and better kept cars are worth more", () => {
  assert.ok(estimate({ mileage: 30000 }).price > estimate({ mileage: 100000 }).price);
  assert.ok(estimate({ condition: "excellent" }).price > estimate({}).price);
  assert.ok(estimate({}).price > estimate({ condition: "good" }).price);
  assert.ok(estimate({ condition: "good" }).price > estimate({ condition: "needs-work" }).price);

  const adjustments = learnAdjustments(references);
  assert.ok(adjustments[0] > 0 && adjustments[1] < 0);
});

test("the range contains the price and comparables are the same model within two years", () => {
  const result = estimate({});
  assert.ok(result.low < result.price && result.price < result.high);
  assert.ok(result.comparables.length >= 3);
  assert.ok(result.comparables.every((item) => item.modelId === car.modelId && Math.abs(item.year - car.year) <= 2));
});

test("no number is given without enough similar cars", () => {
  assert.equal(estimate({ modelId: "unknown" }), null);
  assert.equal(estimate({ year: 2008 }), null);
  assert.equal(estimate({ mileage: 490000 }), null);
  assert.equal(estimatePrice(car, references.filter((item) => item.modelId === car.modelId).slice(0, 2)), null);
});

test("one absurd listing barely moves the estimate", () => {
  const index = references.findIndex((item) => item.modelId === car.modelId && item.year === car.year);
  const changed = references.map((item, position) => (position === index ? { ...item, price: item.price * 5 } : item));
  const before = estimate({}).price;
  assert.ok(Math.abs(estimatePrice(car, changed, learnAdjustments(references)).price / before - 1) < 0.1);
});

test("every model in the list has references and a unique id", () => {
  assert.equal(new Set(models.map((model) => model.id)).size, models.length);
  assert.ok(models.every((model) => references.some((reference) => reference.modelId === model.id)));
});
