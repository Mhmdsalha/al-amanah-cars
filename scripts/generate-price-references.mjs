// Writes the demo price references used by /estimate. These are invented prices, not market data.
// Run: node scripts/generate-price-references.mjs
import { writeFileSync } from "node:fs";

// [id, brand, name, fuel, first year, price of a 2024 car in excellent condition, yearly value kept, loss per 10,000 km, listings]
const models = [
  ["toyota-camry-hybrid", "تويوتا", "كامري", "هايبرد", 2018, 30500, 0.92, 0.009, 16],
  ["toyota-corolla-hybrid", "تويوتا", "كورولا", "هايبرد", 2019, 23500, 0.93, 0.009, 14],
  ["toyota-rav4-hybrid", "تويوتا", "راف فور", "هايبرد", 2018, 36500, 0.925, 0.009, 14],
  ["toyota-prius", "تويوتا", "بريوس", "هايبرد", 2016, 27500, 0.915, 0.01, 16],
  ["hyundai-sonata-hybrid", "هيونداي", "سوناتا", "هايبرد", 2017, 25500, 0.9, 0.012, 16],
  ["hyundai-elantra", "هيونداي", "إلنترا", "بنزين", 2017, 19000, 0.905, 0.012, 16],
  ["hyundai-tucson", "هيونداي", "توسان", "بنزين", 2017, 29500, 0.9, 0.012, 16],
  ["hyundai-tucson-hybrid", "هيونداي", "توسان", "هايبرد", 2021, 33500, 0.905, 0.011, 12],
  ["hyundai-santa-fe", "هيونداي", "سانتا في", "بنزين", 2017, 40500, 0.895, 0.012, 14],
  ["hyundai-ioniq-5", "هيونداي", "أيونيك 5", "كهرباء", 2021, 40500, 0.87, 0.013, 14],
  ["hyundai-kona-electric", "هيونداي", "كونا", "كهرباء", 2018, 27000, 0.87, 0.014, 14],
  ["kia-sportage", "كيا", "سبورتاج", "بنزين", 2017, 31500, 0.9, 0.012, 16],
  ["kia-sportage-hybrid", "كيا", "سبورتاج", "هايبرد", 2021, 40500, 0.905, 0.011, 12],
  ["kia-k5", "كيا", "K5", "بنزين", 2019, 25500, 0.9, 0.012, 14],
  ["kia-sorento", "كيا", "سورينتو", "بنزين", 2018, 41500, 0.895, 0.012, 12],
  ["kia-niro-ev", "كيا", "نيرو", "كهرباء", 2019, 29500, 0.87, 0.014, 14],
  ["kia-ev6", "كيا", "EV6", "كهرباء", 2022, 49500, 0.87, 0.013, 12],
  ["tesla-model-3", "تسلا", "موديل 3", "كهرباء", 2018, 38500, 0.88, 0.011, 16],
  ["tesla-model-y", "تسلا", "موديل Y", "كهرباء", 2020, 49500, 0.88, 0.011, 16],
  ["volkswagen-id4", "فولكسفاغن", "ID.4", "كهرباء", 2021, 41000, 0.865, 0.013, 14],
  ["volkswagen-golf", "فولكسفاغن", "غولف", "بنزين", 2016, 30500, 0.895, 0.013, 14],
  ["volkswagen-tiguan", "فولكسفاغن", "تيغوان", "بنزين", 2017, 36500, 0.89, 0.013, 12],
  ["bmw-3-series", "بي إم دبليو", "الفئة الثالثة", "بنزين", 2017, 52000, 0.875, 0.015, 16],
  ["bmw-5-series", "بي إم دبليو", "الفئة الخامسة", "بنزين", 2017, 68000, 0.865, 0.016, 14],
  ["bmw-x5", "بي إم دبليو", "X5", "بنزين", 2018, 94000, 0.87, 0.015, 14],
  ["mercedes-c-class", "مرسيدس", "الفئة C", "بنزين", 2017, 56500, 0.875, 0.015, 16],
  ["mercedes-e-class-hybrid", "مرسيدس", "الفئة E", "هايبرد", 2018, 62000, 0.865, 0.016, 14],
  ["mercedes-gle", "مرسيدس", "GLE", "هايبرد", 2019, 92500, 0.875, 0.015, 12],
  ["audi-a6", "أودي", "A6", "بنزين", 2017, 58000, 0.86, 0.016, 12],
  ["audi-q5", "أودي", "Q5", "بنزين", 2017, 56000, 0.87, 0.015, 12],
  ["porsche-macan", "بورشه", "ماكان", "بنزين", 2018, 76000, 0.885, 0.014, 10],
  ["porsche-taycan", "بورشه", "تايكان", "كهرباء", 2020, 84500, 0.84, 0.016, 7],
];
const lastYear = 2025;
const conditions = [
  ["excellent", 1, 0.3],
  ["very-good", 0.955, 0.35],
  ["good", 0.9, 0.25],
  ["needs-work", 0.79, 0.1],
];

// Seeded, so running the script again writes the same file.
let state = 20270101;
function random() {
  state = (state + 0x6d2b79f5) | 0;
  let value = Math.imul(state ^ (state >>> 15), 1 | state);
  value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
  return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
}
const normal = () => Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random());

function pickCondition() {
  let left = random();
  return conditions.find(([, , share]) => (left -= share) < 0) ?? conditions[0];
}

const references = models.flatMap(([modelId, , , , firstYear, basePrice, kept, lossPer10k, count]) =>
  Array.from({ length: count }, (_, index) => {
    const year = firstYear + (index % (lastYear - firstYear + 1));
    const age = lastYear + 1 - year;
    const mileage = Math.max(1500, Math.round((age * 15500 * (1 + 0.35 * normal())) / 500) * 500);
    const [condition, conditionFactor] = pickCondition();
    // Most sellers ask near the usual price, and a few ask far too much or too little.
    const sellerFactor = random() < 0.05 ? (random() < 0.5 ? 0.82 : 1.2) : Math.exp(0.05 * normal());
    const price =
      basePrice * kept ** (2024 - year) * (1 - lossPer10k) ** ((mileage - 20000) / 10000) * conditionFactor * sellerFactor;

    return { condition, mileage, modelId, price: Math.round(price / 100) * 100, year };
  }),
);

const lines = [
  "{",
  '  "models": [',
  models.map(([id, brand, name, fuel]) => `    ${JSON.stringify({ brand, fuel, id, name })}`).join(",\n"),
  "  ],",
  '  "references": [',
  references.map((reference) => `    ${JSON.stringify(reference)}`).join(",\n"),
  "  ]",
  "}",
  "",
];

writeFileSync(new URL("../src/lib/data/price-references.json", import.meta.url), lines.join("\n"));
console.log(`${models.length} models, ${references.length} references`);
