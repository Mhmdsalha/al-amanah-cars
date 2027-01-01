const endpoint = "https://generativelanguage.googleapis.com/v1beta/interactions";
const defaultModel = "gemini-3.5-flash-lite";
// Covers every attempt together, and stays below the route's 30 second limit.
const timeoutMs = 20_000;
// The free tier often answers 503 for a moment when Google is busy, so a short wait usually fixes it.
const retryDelaysMs = [500, 1500];

export type GeminiTurn = { role: "assistant" | "user"; text: string };

export class GeminiError extends Error {
  constructor(readonly status: number) {
    super(`Gemini request failed with status ${status}`);
  }
}

type InteractionBody = {
  status?: string;
  steps?: Array<{ content?: Array<{ text?: string; type?: string }>; type?: string }>;
};

async function postWithRetry(request: RequestInit) {
  for (let attempt = 0; ; attempt += 1) {
    const response = await fetch(endpoint, request);

    if (response.status < 500 || attempt === retryDelaysMs.length) {
      return response;
    }

    await new Promise((resolve) => setTimeout(resolve, retryDelaysMs[attempt]));
  }
}

/** Sends the conversation to Gemini and returns its JSON answer, parsed but not validated. */
export async function askGemini(systemInstruction: string, turns: GeminiTurn[], schema: object): Promise<unknown> {
  const response = await postWithRetry({
    body: JSON.stringify({
      generation_config: { max_output_tokens: 1200, thinking_level: "low" },
      input: turns.map((turn) => ({
        content: [{ text: turn.text, type: "text" }],
        type: turn.role === "user" ? "user_input" : "model_output",
      })),
      model: process.env.GEMINI_MODEL?.trim() || defaultModel,
      response_format: { mime_type: "application/json", schema, type: "text" },
      // Google keeps interactions by default. Visitors' chats should not be stored in the project.
      store: false,
      system_instruction: systemInstruction,
    }),
    cache: "no-store",
    headers: {
      "Api-Revision": "2026-05-20",
      "Content-Type": "application/json",
      "x-goog-api-key": process.env.GEMINI_API_KEY?.trim() ?? "",
    },
    method: "POST",
    signal: AbortSignal.timeout(timeoutMs),
  });

  if (!response.ok) {
    throw new GeminiError(response.status);
  }

  const body = (await response.json()) as InteractionBody;
  const text = (body.steps ?? [])
    .filter((step) => step.type === "model_output")
    .flatMap((step) => step.content ?? [])
    .map((part) => part.text ?? "")
    .join("");

  return JSON.parse(text);
}
