import { NextResponse } from "next/server";
import { answerVisitor } from "@/lib/chat/assistant";
import { GeminiError } from "@/lib/chat/gemini";
import { isRateLimited } from "@/lib/chat/rate-limit";
import { type ChatRequest, type ChatTurn, maxHistoryTurns, maxMessageLength } from "@/lib/chat/types";
import { getInventory } from "@/lib/data/inventory";

export const maxDuration = 30;

const maxBodyLength = 20_000;
const maxReplyLength = 2000;
const maxInventory = 60;

// Google's terms require the paid tier for visitors in the EEA, Switzerland, and the UK.
const paidTierCountries = new Set(
  "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO CH GB".split(" "),
);

function fail(error: string, status: number) {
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

function parseTurn(value: unknown): ChatTurn | null {
  const { carIds, role, text } = (value ?? {}) as Record<string, unknown>;

  if (typeof text !== "string" || !text.trim()) {
    return null;
  }

  if (role === "user") {
    return text.length <= maxMessageLength ? { role, text: text.trim() } : null;
  }

  if (role === "assistant" && text.length <= maxReplyLength) {
    return {
      carIds: Array.isArray(carIds) ? carIds.filter((id) => typeof id === "string").slice(0, 3) : [],
      role,
      text,
    };
  }

  return null;
}

function parseRequest(body: string): ChatRequest | null {
  let data: { currentCarId?: unknown; messages?: unknown } | null;

  try {
    data = JSON.parse(body);
  } catch {
    return null;
  }

  if (!Array.isArray(data?.messages)) {
    return null;
  }

  const turns = data.messages.slice(-maxHistoryTurns).map(parseTurn);
  const messages = turns.filter((turn) => turn !== null);

  if (messages.length !== turns.length || messages.at(-1)?.role !== "user") {
    return null;
  }

  return {
    currentCarId: typeof data.currentCarId === "string" ? data.currentCarId : undefined,
    messages: messages.slice(messages.findIndex((message) => message.role === "user")),
  };
}

export async function POST(request: Request) {
  if (!process.env.GEMINI_API_KEY?.trim()) {
    return fail("unavailable", 503);
  }

  if (!isSameOrigin(request)) {
    return fail("forbidden", 403);
  }

  if (paidTierCountries.has(request.headers.get("x-vercel-ip-country") ?? "")) {
    return fail("region", 451);
  }

  if (Number(request.headers.get("content-length") ?? 0) > maxBodyLength) {
    return fail("invalid", 413);
  }

  const chatRequest = parseRequest((await request.text()).slice(0, maxBodyLength));

  if (!chatRequest) {
    return fail("invalid", 400);
  }

  if (isRateLimited(request.headers.get("x-real-ip") ?? "local")) {
    return fail("busy", 429);
  }

  try {
    return NextResponse.json(await answerVisitor(chatRequest, await getInventory(maxInventory)));
  } catch (error) {
    // The message only names the failure. Visitors' text is never logged.
    console.error("[chat]", error instanceof Error ? error.message : "unknown error");

    if (error instanceof GeminiError && (error.status === 429 || error.status >= 500)) {
      return fail("busy", error.status === 429 ? 429 : 503);
    }

    return fail("failed", 502);
  }
}
