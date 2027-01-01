import assert from "node:assert/strict";
import test from "node:test";
import { createCompareHref, getAdvantage, parseCompareIds } from "../src/lib/utils/compare.ts";

test("car ids in the link are cleaned, unique, and limited to three", () => {
  assert.deepEqual(parseCompareIds(undefined), []);
  assert.deepEqual(parseCompareIds("a,, b ,a"), ["a", "b"]);
  assert.deepEqual(parseCompareIds("a,b,c,d"), ["a", "b", "c"]);
  assert.deepEqual(parseCompareIds(["a", "b"]), ["a", "b"]);
});

test("links escape ids", () => {
  assert.equal(createCompareHref([]), "/compare");
  assert.equal(createCompareHref(["a", "b&c"]), "/compare?cars=a,b%26c");
});

test("only real advantages are marked", () => {
  const cars = [
    { mileage: 10, price: 100, year: 2022 },
    { mileage: 20, price: 100, year: 2023 },
  ];

  assert.equal(getAdvantage("price", cars[0], cars), null);
  assert.equal(getAdvantage("mileage", cars[0], cars), "الأقل ممشى");
  assert.equal(getAdvantage("mileage", cars[1], cars), null);
  assert.equal(getAdvantage("year", cars[1], cars), "الأحدث");
  assert.equal(getAdvantage("year", cars[0], cars.slice(0, 1)), null);
});
