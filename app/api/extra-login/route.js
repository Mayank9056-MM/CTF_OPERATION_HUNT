import crypto from "crypto";
import { NextResponse } from "next/server";
import { extraLoginSchema, parseJsonBody } from "@/lib/validation";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

const CREDENTIALS = {
  Ibharim_admin: "password",
};

const FLAG = "CTF{yougottheaccess}";

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a), "utf8");
  const bufB = Buffer.from(String(b), "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export async function POST(req) {
  const ip = getClientIp(req);
  const limit = checkRateLimit(`extra-login:${ip}`, {
    limit: 10,
    windowMs: 60_000,
  });
  if (!limit.allowed) {
    return NextResponse.json(
      {
        success: false,
        message: `// RATE LIMITED — RETRY IN ${limit.retryAfterSeconds}s`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      },
    );
  }

  const parsed = await parseJsonBody(req, extraLoginSchema);
  if (!parsed.ok) {
    return NextResponse.json(
      { success: false, message: "// ACCESS DENIED — INVALID INPUT" },
      { status: 400 },
    );
  }

  const { username, password } = parsed.data;
  const expected = Object.prototype.hasOwnProperty.call(CREDENTIALS, username)
    ? CREDENTIALS[username]
    : null;

  if (expected && safeEqual(password, expected)) {
    return NextResponse.json({ success: true, flag: FLAG });
  }

  return NextResponse.json(
    { success: false, message: "Incorrect credentials" },
    { status: 401 },
  );
}
