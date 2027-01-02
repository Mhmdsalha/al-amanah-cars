// Adds the demo cars to an empty database.
// Run: node --env-file=.env.local scripts/seed-cars.mjs
import { createClient } from "@supabase/supabase-js";
import { seedCars } from "../src/lib/data/seed-cars.ts";

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false },
});
const { count, error: countError } = await supabase.from("cars").select("id", { count: "exact", head: true });

if (countError) {
  throw new Error(`Could not read the cars table: ${countError.message}`);
}

if (count) {
  console.log(`The database already has ${count} cars. Nothing was added.`);
} else {
  const { error } = await supabase.from("cars").insert(seedCars);

  if (error) {
    throw new Error(`Could not add the cars: ${error.message}`);
  }

  console.log(`Added ${seedCars.length} cars.`);
}
