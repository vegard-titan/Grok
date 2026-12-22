import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE,
  createAdminToken,
  isAdminConfigured,
  passwordsMatch,
} from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "ADMIN_PASSWORD is not set. Add it as an environment variable, then reload this page.",
      },
      { status: 503 },
    );
  }

  const body = (await request.json().catch(() => null)) as { password?: string } | null;
  if (!body?.password || !passwordsMatch(body.password)) {
    return NextResponse.json({ ok: false, error: "Invalid password." }, { status: 401 });
  }

  const forwarded = request.headers.get("x-forwarded-proto");
  const secure = forwarded === "https" || new URL(request.url).protocol === "https:";

  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE, createAdminToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure,
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return response;
}
