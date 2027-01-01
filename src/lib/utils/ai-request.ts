import { NextResponse } from "next/server";
import { GeminiError } from "@/lib/chat/gemini";
import { isRateLimited } from "@/lib/chat/rate-limit";

// Google's terms require the paid tier for visitors in the EEA, Switzerland, and the UK.
const paidTierCountries = new Set(
  "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO CH GB".split(" "),
);

export function fail(error: string, status: number) {
  return NextResponse.json({ error }, { status });
}

function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");

  try {
    return Boolean(origin) && new URL(origin as string).host === request.headers.get("host");
  } catch {
    return false;
  }
}

/** Checks shared by every route that sends visitors' text to Gemini. Returns null when the request may go on. */
export function rejectAiRequest(request: Request, maxBodyLength: number) {
  if (!process.env.GEMINI_API_KEY?.trim()) {
    return fail("unavailable", 503);
  }

  if (!isSameOrigin(request)) {
    return fail("forbidden", 403);
  }

  if (paidTierCountries.has(request.headers.get("x-vercel-ip-country") ?? "")) {
    return fail("region", 451);
  }

  return Number(request.headers.get("content-length") ?? 0) > maxBodyLength ? fail("invalid", 413) : null;
}

/** Counts this request. Every AI feature shares one limit because they share one free quota. */
export function isVisitorLimited(request: Request) {
  return isRateLimited(request.headers.get("x-real-ip") ?? "local");
}

export function failFromError(feature: string, error: unknown) {
  // The message only names the failure. Visitors' text is never logged.
  console.error(`[${feature}]`, error instanceof Error ? error.message : "unknown error");

  if (error instanceof GeminiError && (error.status === 429 || error.status >= 500)) {
    return fail("busy", error.status === 429 ? 429 : 503);
  }

  return fail("failed", 502);
}
