import { NextResponse } from "next/server";
import type { CarCondition, CarSpecs } from "@/lib/estimate/engine";
import { estimateFromReferences, referenceModels } from "@/lib/estimate/references";
import { type EstimateResponse, conditionLabels, firstYear, lastYear, maxMileage } from "@/lib/estimate/types";

const maxBodyLength = 1000;

function isWholeNumber(value: unknown, min: number, max: number): value is number {
  return Number.isInteger(value) && (value as number) >= min && (value as number) <= max;
}

function parseSpecs(body: string): CarSpecs | null {
  let data: Record<string, unknown> | null;

  try {
    data = JSON.parse(body);
  } catch {
    return null;
  }

  const { condition, mileage, modelId, year } = data ?? {};
  const model = referenceModels.find(({ id }) => id === modelId);

  if (
    !model ||
    !isWholeNumber(year, firstYear, lastYear) ||
    !isWholeNumber(mileage, 0, maxMileage) ||
    typeof condition !== "string" ||
    !Object.hasOwn(conditionLabels, condition)
  ) {
    return null;
  }

  return { condition: condition as CarCondition, mileage, modelId: model.id, year };
}

export async function POST(request: Request) {
  const specs = parseSpecs((await request.text()).slice(0, maxBodyLength));

  if (!specs) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  return NextResponse.json<EstimateResponse>({ estimate: estimateFromReferences(specs) });
}
