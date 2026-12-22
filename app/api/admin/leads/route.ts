import { NextResponse } from "next/server";
import { isAdminConfigured, isAdminRequest } from "@/lib/auth";
import { query } from "@/lib/db";
import { isLeadStatus, type LeadRecord } from "@/lib/leads";

export const dynamic = "force-dynamic";

async function guard() {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      { ok: false, error: "ADMIN_PASSWORD is not configured." },
      { status: 503 },
    );
  }
  if (!(await isAdminRequest())) {
    return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }
  return null;
}

export async function GET() {
  const denied = await guard();
  if (denied) return denied;

  const result = await query<LeadRecord>(
    "SELECT * FROM leads ORDER BY created_at DESC LIMIT 1000",
  );
  return NextResponse.json({ ok: true, leads: result.rows });
}

export async function PATCH(request: Request) {
  const denied = await guard();
  if (denied) return denied;

  const body = (await request.json().catch(() => null)) as
    | { id?: string; status?: string }
    | null;
  if (!body?.id || !body.status || !isLeadStatus(body.status)) {
    return NextResponse.json({ ok: false, error: "Invalid status update." }, { status: 400 });
  }

  const result = await query<LeadRecord>(
    `UPDATE leads
     SET status = $1, updated_at = now()
     WHERE id = $2
     RETURNING *`,
    [body.status, body.id],
  );

  if (!result.rows[0]) {
    return NextResponse.json({ ok: false, error: "Lead not found." }, { status: 404 });
  }

  return NextResponse.json({ ok: true, lead: result.rows[0] });
}
