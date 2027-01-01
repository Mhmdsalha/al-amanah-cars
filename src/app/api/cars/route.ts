import { NextResponse } from "next/server";
import { getCarsByIds } from "@/lib/data/inventory";

const maxIds = 50;
const maxIdLength = 64;

export async function GET(request: Request) {
  const ids = (new URL(request.url).searchParams.get("ids") ?? "")
    .split(",")
    .filter((id) => id && id.length <= maxIdLength)
    .slice(0, maxIds);
  const cars = await getCarsByIds(ids);

  return cars ? NextResponse.json({ cars }) : NextResponse.json({ error: "failed" }, { status: 502 });
}
