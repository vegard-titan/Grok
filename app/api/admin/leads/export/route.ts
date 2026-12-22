import { NextResponse } from "next/server";
import { isAdminConfigured, isAdminRequest } from "@/lib/auth";
import { query } from "@/lib/db";
import { leadsToCsv, type LeadRecord } from "@/lib/leads";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      { ok: false, error: "ADMIN_PASSWORD is not configured." },
      { status: 503 },
    );
  }
  if (!(await isAdminRequest())) {
    return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }

  const result = await query<LeadRecord>(
    "SELECT * FROM leads ORDER BY created_at DESC",
  );
  const csv = leadsToCsv(result.rows);

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="brownsville-forklift-leads.csv"',
    },
  });
}
