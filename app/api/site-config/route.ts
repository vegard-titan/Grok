import { NextResponse } from "next/server";
import { getRequestPhoneConfig } from "@/lib/phone";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    phone: await getRequestPhoneConfig(),
  });
}
