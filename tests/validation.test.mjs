import assert from "node:assert/strict";
import test from "node:test";
import { readCar, readSellRequest } from "../src/lib/validation.ts";

const photoPrefix = "https://example.supabase.co/storage/v1/object/public/car-images/";

function createForm(values) {
  const form = new FormData();

  Object.entries(values).forEach(([name, value]) => [value].flat().forEach((item) => form.append(name, item)));
  return form;
}

const request = {
  car_brand: "كيا",
  car_mileage: "٦٠,٠٠٠",
  car_model: "سبورتاج",
  car_year: "2021",
  consent: "on",
  owner_name: "سامي",
  owner_phone: "079 123 4567",
};
const car = {
  brand: "كيا",
  category: "korean",
  color: "أبيض",
  condition: "ممتازة",
  fuel_type: "بنزين",
  images: ["/cars/kia.jpg", `${photoPrefix}a-1.jpg`],
  mileage: "0",
  price: "25000",
  status: "available",
  title: "كيا سبورتاج",
  transmission: "أوتوماتيك",
  year: "2022",
};

test("a correct sell request is cleaned and accepted", () => {
  const { errors, request: result } = readSellRequest(createForm(request));

  assert.deepEqual(errors, {});
  assert.equal(result.owner_phone, "+962791234567");
  assert.equal(result.car_mileage, 60000);
  assert.equal(result.car_price, null);
});

test("sell request fields are checked", () => {
  const check = (changes) => Object.keys(readSellRequest(createForm({ ...request, ...changes })).errors);

  assert.deepEqual(check({ consent: "" }), ["consent"]);
  assert.deepEqual(check({ owner_phone: "123" }), ["owner_phone"]);
  assert.deepEqual(check({ owner_phone: "<script>" }), ["owner_phone"]);
  assert.deepEqual(check({ car_year: "1900" }), ["car_year"]);
  assert.deepEqual(check({ car_mileage: "-5" }), ["car_mileage"]);
  assert.deepEqual(check({ owner_name: "x".repeat(81) }), ["owner_name"]);
  assert.equal(readSellRequest(new FormData()).errors.owner_name, "هذا الحقل مطلوب.");
});

test("only known fields are passed on", () => {
  const { request: result } = readSellRequest(createForm({ ...request, id: "x", status: "listed" }));

  assert.ok(!("status" in result) && !("id" in result));
});

test("car fields and photo addresses are checked", () => {
  const check = (changes) => Object.keys(readCar(createForm({ ...car, ...changes }), photoPrefix).errors);

  assert.deepEqual(check({}), []);
  assert.deepEqual(check({ status: "stolen" }), ["status"]);
  assert.deepEqual(check({ price: "0" }), ["price"]);
  assert.deepEqual(check({ images: "https://evil.example/a.jpg" }), ["images"]);
  assert.deepEqual(check({ images: "javascript:alert(1)" }), ["images"]);
  assert.deepEqual(check({ images: `${photoPrefix}../../secret` }), ["images"]);
  assert.deepEqual(check({ images: Array(13).fill("/cars/a.jpg") }), ["images"]);
});
