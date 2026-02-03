import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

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

    const r = await fetch(`${base}/public/analyze`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Service-Token": token,
      },
      body: JSON.stringify(body),
      signal: ctrl.signal,
    }).catch((e) => {
      // surface clean error when FastAPI isn’t reachable
      throw new Error(`Backend unreachable at ${base} (${e?.message || "fetch error"})`);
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
export async function GET() {
  return NextResponse.json({ ok: true, route: "/api/analyze" });
}
