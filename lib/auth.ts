import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "bfr_admin";

export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD?.trim() ?? "";
}

export function isAdminConfigured(): boolean {
  return getAdminPassword().length > 0;
}

function sign(value: string, secret: string): string {
  return createHmac("sha256", secret).update(value).digest("hex");
}

export function createAdminToken(): string {
  const secret = getAdminPassword();
  const issued = Date.now().toString();
  return `${issued}.${sign(issued, secret)}`;
}

export function verifyAdminToken(token: string | undefined): boolean {
  const secret = getAdminPassword();
  if (!secret || !token) return false;
  const [issued, signature] = token.split(".");
  if (!issued || !signature) return false;
  const age = Date.now() - Number(issued);
  if (!Number.isFinite(age) || age < 0 || age > 1000 * 60 * 60 * 24 * 7) {
    return false;
  }
  const expected = sign(issued, secret);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function passwordsMatch(input: string): boolean {
  const secret = getAdminPassword();
  if (!secret) return false;
  const a = Buffer.from(input);
  const b = Buffer.from(secret);
  if (a.length !== b.length) {
    timingSafeEqual(Buffer.from(secret), Buffer.from(secret));
    return false;
  }
  return timingSafeEqual(a, b);
}

export async function isAdminRequest(): Promise<boolean> {
  if (!isAdminConfigured()) return false;
  const store = await cookies();
  return verifyAdminToken(store.get(ADMIN_COOKIE)?.value);
}
