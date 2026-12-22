export const LEAD_STATUSES = [
  "new",
  "contacted",
  "qualified",
  "dispatched",
] as const;

export type LeadStatus = (typeof LEAD_STATUSES)[number];

export type LeadInput = {
  equipmentType: string;
  requiredCapacity: string;
  fuelPreference: string;
  rentalDuration: string;
  deliveryLocation: string;
  deliveryZip: string;
  targetDeliveryDate: string;
  companyName: string;
  contactName: string;
  phone: string;
  email: string;
  projectNotes: string;
  sourcePage: string;
  honeypot?: string;
};

export type LeadRecord = {
  id: string;
  created_at: string;
  updated_at: string;
  status: LeadStatus;
  source_page: string | null;
  equipment_type: string;
  required_capacity: string | null;
  fuel_preference: string | null;
  rental_duration: string;
  delivery_location: string;
  delivery_zip: string | null;
  target_delivery_date: string | null;
  company_name: string;
  contact_name: string;
  phone: string;
  email: string;
  project_notes: string | null;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[\d\s()+.\-]{7,20}$/;

function clean(value: unknown, max = 500): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

export function parseLeadInput(body: unknown):
  | { ok: true; data: LeadInput }
  | { ok: false; error: string } {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Invalid request body." };
  }

  const raw = body as Record<string, unknown>;
  const data: LeadInput = {
    equipmentType: clean(raw.equipmentType, 120),
    requiredCapacity: clean(raw.requiredCapacity, 80),
    fuelPreference: clean(raw.fuelPreference, 80),
    rentalDuration: clean(raw.rentalDuration, 40),
    deliveryLocation: clean(raw.deliveryLocation, 200),
    deliveryZip: clean(raw.deliveryZip, 12),
    targetDeliveryDate: clean(raw.targetDeliveryDate, 20),
    companyName: clean(raw.companyName, 160),
    contactName: clean(raw.contactName, 120),
    phone: clean(raw.phone, 40),
    email: clean(raw.email, 160).toLowerCase(),
    projectNotes: clean(raw.projectNotes, 4000),
    sourcePage: clean(raw.sourcePage, 400),
    honeypot: clean(raw.companyWebsite, 200),
  };

  if (data.honeypot) {
    return { ok: false, error: "Unable to submit this request." };
  }
  if (!data.equipmentType) return { ok: false, error: "Select an equipment type." };
  if (!data.rentalDuration) return { ok: false, error: "Select a rental duration." };
  if (!data.deliveryLocation) {
    return { ok: false, error: "Enter the delivery location or job site." };
  }
  if (!data.companyName) return { ok: false, error: "Enter the company name." };
  if (!data.contactName) return { ok: false, error: "Enter a contact name." };
  if (!PHONE_RE.test(data.phone)) {
    return { ok: false, error: "Enter a valid phone number." };
  }
  if (!EMAIL_RE.test(data.email)) {
    return { ok: false, error: "Enter a valid email address." };
  }
  if (
    data.targetDeliveryDate &&
    !/^\d{4}-\d{2}-\d{2}$/.test(data.targetDeliveryDate)
  ) {
    return { ok: false, error: "Enter a valid delivery date." };
  }

  return { ok: true, data };
}

export function isLeadStatus(value: string): value is LeadStatus {
  return (LEAD_STATUSES as readonly string[]).includes(value);
}

export function leadsToCsv(leads: LeadRecord[]): string {
  const headers = [
    "id",
    "created_at",
    "updated_at",
    "status",
    "source_page",
    "equipment_type",
    "required_capacity",
    "fuel_preference",
    "rental_duration",
    "delivery_location",
    "delivery_zip",
    "target_delivery_date",
    "company_name",
    "contact_name",
    "phone",
    "email",
    "project_notes",
  ];

  const serialize = (value: unknown) => {
    if (value == null) return "";
    if (value instanceof Date) {
      const iso = value.toISOString();
      return iso.endsWith("T00:00:00.000Z") ? iso.slice(0, 10) : iso;
    }
    return String(value);
  };

  const escape = (value: unknown) => {
    const text = serialize(value);
    if (/[",\n]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
    return text;
  };

  const rows = leads.map((lead) =>
    headers.map((header) => escape(lead[header as keyof LeadRecord])).join(","),
  );

  return [headers.join(","), ...rows].join("\n");
}
