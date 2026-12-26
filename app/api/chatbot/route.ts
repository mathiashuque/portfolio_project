import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { runWorkflow } from "./Agent";
import { parseHistory } from "./history";
import { getClientIp } from "@/lib/serverSecurity";
import {
  CHAT_IP_MESSAGE_LIMIT,
  CHAT_RATE_LIMIT_WINDOW_SECONDS,
  CHAT_SESSION_MESSAGE_LIMIT,
  MAX_MESSAGE_CHARS,
} from "@/lib/chat";
import { rateLimit } from "@/lib/rateLimit";

const SID_COOKIE = "chat_sid_v2";
const SID_MAX_AGE_SECONDS = 60 * 60 * 24;

function getSID(req: NextRequest): { sid: string; isNew: boolean } {
  const existing = req.cookies.get(SID_COOKIE)?.value;
  if (existing) return { sid: existing, isNew: false };
  return { sid: crypto.randomUUID(), isNew: true };
}

function setSIDCookie(res: NextResponse, sid: string) {
  res.cookies.set(SID_COOKIE, sid, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SID_MAX_AGE_SECONDS,
  });
}

function rateLimited(sid: string, isNew: boolean, retryAfter: number) {
  const out = NextResponse.json(
    { error: "rate_limited" },
    { status: 429, headers: { "Retry-After": String(retryAfter) } },
  );
  if (isNew) setSIDCookie(out, sid);
  return out;
}

export async function POST(req: NextRequest) {
  try {
    // 1) INPUT VALIDATION
    const body = (await req.json().catch(() => ({}))) as Record<
      string,
      unknown
    >;
    const input = (body.message as string) ?? (body.input as string) ?? "";

    if (!input) {
      return NextResponse.json({ error: "Missing message" }, { status: 400 });
    }
    if (typeof input !== "string") {
      return NextResponse.json(
        { error: "Invalid message format" },
        { status: 400 },
      );
    }
    if (input.length > MAX_MESSAGE_CHARS) {
      return NextResponse.json(
        { error: `Message too long (max ${MAX_MESSAGE_CHARS} characters)` },
        { status: 413 },
      );
    }

    // 2) RATE LIMIT (IP + sesión)
    const ip = getClientIp(req);
    const { sid, isNew } = getSID(req);

    const ipKey = `rl:ip:${encodeURIComponent(ip)}`;
    const ipLimit = rateLimit(
      ipKey,
      CHAT_IP_MESSAGE_LIMIT,
      CHAT_RATE_LIMIT_WINDOW_SECONDS,
    );

    if (!ipLimit.allowed) return rateLimited(sid, isNew, ipLimit.retryAfter);

    const sidLimit = rateLimit(
      `rl:sid:${sid}`,
      CHAT_SESSION_MESSAGE_LIMIT,
      CHAT_RATE_LIMIT_WINDOW_SECONDS,
    );

    if (!sidLimit.allowed) return rateLimited(sid, isNew, sidLimit.retryAfter);

    // 3) RUN WITH MEMORY (last 3 Q&A pairs, sent by the client)
    const { answer } = await runWorkflow({
      input_as_text: input,
      history: parseHistory(body.history),
    });

    const out = NextResponse.json({ answer });
    if (isNew) setSIDCookie(out, sid);
    return out;
  } catch (error) {
    console.error("Chatbot error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
