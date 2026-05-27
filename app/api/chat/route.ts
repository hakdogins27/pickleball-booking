import { NextResponse } from 'next/server';
import { z } from 'zod';

const chatBodySchema = z.object({
  message: z.string().min(1, "Message cannot be empty"),
  sessionId: z.string().optional(),
  history: z.array(z.any()).optional(),
}).passthrough();

// Use a global variable to persist the Map across Next.js HMR reloads
const globalAny: any = global;
if (!globalAny.rateLimitMap) {
  globalAny.rateLimitMap = new Map<string, { count: number; timestamp: number }>();
}
const rateLimitMap = globalAny.rateLimitMap;

const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute window
const MAX_REQUESTS_PER_WINDOW = 15;     // Max 15 messages per minute per IP

export async function POST(request: Request) {
  try {
    // 1. Rate Limiting Logic
    // Grab IP or fallback to session ID or anonymous
    const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'anonymous';
    const now = Date.now();
    
    let rateLimitData = rateLimitMap.get(ip);
    if (!rateLimitData || now - rateLimitData.timestamp > RATE_LIMIT_WINDOW_MS) {
      rateLimitData = { count: 1, timestamp: now };
    } else {
      rateLimitData.count++;
    }
    rateLimitMap.set(ip, rateLimitData);

    if (rateLimitData.count > MAX_REQUESTS_PER_WINDOW) {
      return NextResponse.json({ message: "You're sending messages too fast! Please wait a minute before replying." }, { status: 429 });
    }

    // 2. Proceed with actual webhook request
    const rawBody = await request.json();
    const parseResult = chatBodySchema.safeParse(rawBody);

    if (!parseResult.success) {
      return NextResponse.json(
        { message: "Invalid request format", errors: parseResult.error.issues },
        { status: 400 }
      );
    }

    const body = parseResult.data;
    
    // Fallback to localhost if environment variable is not set (e.g., during local development without .env)
    const webhookUrl = process.env.N8N_WEBHOOK_URL || 'http://localhost:5678/webhook/sam-automation';

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      console.error(`n8n webhook failed with status: ${response.status}`);
      return NextResponse.json({ message: "Sorry, I'm having trouble connecting to the booking system right now." }, { status: response.status });
    }

    let data;
    try {
      const text = await response.text();
      if (!text || text.trim() === '') {
        data = {};
      } else {
        data = JSON.parse(text);
      }
    } catch (e) {
      console.error('Failed to parse webhook response as JSON. The n8n instance might be sleeping or returning an error page.');
      return NextResponse.json({ message: "The booking system is currently waking up. Please try again in a minute!" }, { status: 503 });
    }
    
    // Handle the standard n8n response shape or arrays
    let message = data.message || (Array.isArray(data) && data[0]?.message) || "Got it! Let me assist you.";

    // Dynamically replace hardcoded checkout URLs to use the exact active origin of this session
    try {
      const activeOrigin = request.headers.get('origin') || new URL(request.url).origin;
      if (typeof message === 'string' && activeOrigin) {
        message = message.replace(/https?:\/\/localhost:3000\/checkout/g, `${activeOrigin}/checkout`);
      }
    } catch (e) {
      console.error('Failed to rewrite checkout URL origin:', e);
    }

    return NextResponse.json({ message });

  } catch (error) {
    console.error('API Route Error:', error);
    return NextResponse.json({ message: "An unexpected error occurred while processing your request." }, { status: 500 });
  }
}
