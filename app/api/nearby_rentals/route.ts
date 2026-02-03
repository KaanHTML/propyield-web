import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const lat = url.searchParams.get("lat");
  const lon = url.searchParams.get("lon");
  const radius = url.searchParams.get("radius_m") ?? "500";
  const limit = url.searchParams.get("limit") ?? "100";

  if (!lat || !lon) {
    return NextResponse.json({ detail: "Missing required query params: lat & lon" }, { status: 400 });
  }

  const backend = process.env.FASTAPI_BASE || "http://127.0.0.1:8010";
  const resp = await fetch(
    `${backend}/nearby_rentals?lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lon)}&radius_m=${encodeURIComponent(radius)}&limit=${encodeURIComponent(limit)}`
  );

  const text = await resp.text();
  try {
    const json = JSON.parse(text);
    return NextResponse.json(json, { status: resp.status });
  } catch {
    return NextResponse.json(
      { detail: `Backend returned non-JSON (${resp.status}): ${text.slice(0,160)}…` },
      { status: 502 }
    );
  }
}
