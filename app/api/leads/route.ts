import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import { parseLeadInput, type LeadRecord } from "@/lib/leads";

export const dynamic = "force-dynamic";

async function forwardLead(lead: LeadRecord) {
  const webhook = process.env.LEAD_WEBHOOK_URL?.trim();
  if (!webhook) return;

  try {
    await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        event: "lead.created",
        lead,
      }),
    });
  } catch {
    // Persistence already succeeded; webhook failure should not drop the lead.
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = parseLeadInput(body);
  if (!parsed.ok) {
    return NextResponse.json({ ok: false, error: parsed.error }, { status: 400 });
  }

  const data = parsed.data;

  try {
    const result = await query<LeadRecord>(
      `INSERT INTO leads (
        source_page, equipment_type, required_capacity, fuel_preference,
        rental_duration, delivery_location, delivery_zip, target_delivery_date,
        company_name, contact_name, phone, email, project_notes
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
      RETURNING *`,
      [
        data.sourcePage || null,
        data.equipmentType,
        data.requiredCapacity || null,
        data.fuelPreference || null,
        data.rentalDuration,
        data.deliveryLocation,
        data.deliveryZip || null,
        data.targetDeliveryDate || null,
        data.companyName,
        data.contactName,
        data.phone,
        data.email,
        data.projectNotes || null,
      ],
    );

    const lead = result.rows[0];
    await forwardLead(lead);
    return NextResponse.json({ ok: true, id: lead.id });
  } catch (error) {
    console.error("Lead insert failed", error);
    return NextResponse.json(
      { ok: false, error: "The request could not be saved. Try again shortly." },
      { status: 500 },
    );
  }
}
