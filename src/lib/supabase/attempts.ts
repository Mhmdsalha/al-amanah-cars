import "server-only";
import { createHmac } from "node:crypto";
import { headers } from "next/headers";
import { createServiceClient } from "./server";

type Limit = { max: number; windowSeconds: number };

/** Counts an attempt by this visitor. When counting fails the attempt is refused. */
export async function isOverLimit(action: string, { max, windowSeconds }: Limit, subject?: string) {
  const visitor = subject ?? (await headers()).get("x-real-ip") ?? "local";
  // Addresses and emails are stored as keyed hashes, never as they are.
  const key = createHmac("sha256", process.env.SUPABASE_SERVICE_ROLE_KEY!).update(`${action}:${visitor}`).digest("hex");
  const { data, error } = await createServiceClient().rpc("is_over_limit", {
    attempt_key: key,
    max_attempts: max,
    window_seconds: windowSeconds,
  });

  if (error) {
    console.error("[attempts]", error.message);
  }

  return Boolean(error) || data === true;
}
