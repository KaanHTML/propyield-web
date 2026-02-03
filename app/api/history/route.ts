import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const plz = searchParams.get("plz");
    const listingType = searchParams.get("listing_type") || "rental";

    if (!plz) {
      return NextResponse.json(
        { detail: "Missing plz query parameter" },
        { status: 400 }
      );
    }

    const base = process.env.FASTAPI_BASE;
    const token = process.env.SERVICE_TOKEN;
    if (!base || !token) {
      return NextResponse.json(
        { detail: "Server env missing (FASTAPI_BASE or SERVICE_TOKEN)" },
        { status: 500 }
      );
    }

    const ctrl = new AbortController();
    const timeout = setTimeout(() => ctrl.abort(), 15000); // 15s safety timeout

    const url = `${base}/public/history?plz=${encodeURIComponent(
      plz
    )}&listing_type=${encodeURIComponent(listingType)}`;

    const r = await fetch(url, {
      method: "GET",
      headers: {
        "X-Service-Token": token,
      },
      signal: ctrl.signal,
    }).catch((e) => {
      throw new Error(
        `Backend unreachable at ${base} (${e?.message || "fetch error"})`
      );
    });

    clearTimeout(timeout);

    const data = await r.json().catch(() => ({}));
    return NextResponse.json(data, { status: r.status });
  } catch (err: any) {
    return NextResponse.json(
      { detail: err?.message || "Proxy error" },
      { status: 502 }
    );
  }
}

// Optional: quick GET to test the route in the browser
export async function HEAD() {
  return NextResponse.json({ ok: true, route: "/api/history" });
}
