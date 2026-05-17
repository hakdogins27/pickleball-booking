import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { targetUrl, ...payload } = body;

    if (!targetUrl) {
      return NextResponse.json({ error: "Missing targetUrl" }, { status: 400 });
    }

    // Call the n8n webhook from the server side to bypass CORS restrictions
    const response = await fetch(targetUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`n8n responded with status: ${response.status}`);
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Payment Webhook Proxy Error:", error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
