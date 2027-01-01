import { NextResponse } from "next/server";
import { answerVisitor } from "@/lib/chat/assistant";
import { type ChatRequest, type ChatTurn, maxHistoryTurns, maxMessageLength } from "@/lib/chat/types";
import { getInventory } from "@/lib/data/inventory";
import { fail, failFromError, isVisitorLimited, rejectAiRequest } from "@/lib/utils/ai-request";

export const maxDuration = 30;

const maxBodyLength = 20_000;
const maxReplyLength = 2000;
const maxInventory = 60;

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
  const rejection = rejectAiRequest(request, maxBodyLength);

  if (rejection) {
    return rejection;
  }

  const chatRequest = parseRequest((await request.text()).slice(0, maxBodyLength));

  if (!chatRequest) {
    return fail("invalid", 400);
  }

  if (isVisitorLimited(request)) {
    return fail("busy", 429);
  }

  try {
    return NextResponse.json(await answerVisitor(chatRequest, await getInventory(maxInventory)));
  } catch (error) {
    return failFromError("chat", error);
  }
}
