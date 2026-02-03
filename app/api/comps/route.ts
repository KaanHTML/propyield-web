import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const data = await req.json();

  const response = await fetch("http://127.0.0.1:8010/public/comps", {
    method: "POST",
    headers: {
      "X-Service-Token": process.env.SERVICE_TOKEN || "",  // Ensure your token is set in .env
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  if (!response.ok) {
    return new NextResponse("Failed to fetch comps", { status: 500 });
  }

  const comps = await response.json();
  return NextResponse.json(comps);
}
