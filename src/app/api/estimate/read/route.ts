import { NextResponse } from "next/server";
import { readDescription } from "@/lib/estimate/read-description";
import { type ReadSpecs, maxDescriptionLength } from "@/lib/estimate/types";
import { fail, failFromError, isVisitorLimited, rejectAiRequest } from "@/lib/utils/ai-request";

export const maxDuration = 30;

const maxBodyLength = 3000;

function parseDescription(body: string) {
  try {
    const text: unknown = JSON.parse(body)?.text;

    return typeof text === "string" && text.length <= maxDescriptionLength ? text.trim() : "";
  } catch {
    return "";
  }
}

export async function POST(request: Request) {
  const rejection = rejectAiRequest(request, maxBodyLength);

  if (rejection) {
    return rejection;
  }

  const description = parseDescription((await request.text()).slice(0, maxBodyLength));

  if (!description) {
    return fail("invalid", 400);
  }

  if (isVisitorLimited(request)) {
    return fail("busy", 429);
  }

  try {
    return NextResponse.json<ReadSpecs>(await readDescription(description));
  } catch (error) {
    return failFromError("estimate", error);
  }
}
