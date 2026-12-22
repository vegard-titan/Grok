export type PhoneConfig = {
  tel: string;
  display: string;
};

export const DEFAULT_PHONE_NUMBER = "+19563002941";
export const DEFAULT_PHONE_DISPLAY = "(956) 300-2941";

function readEnv(name: string): string {
  const value = process.env[name];
  return typeof value === "string" ? value.trim() : "";
}

function toTel(number: string): string {
  const cleaned = number.replace(/[^\d+]/g, "");
  if (!cleaned) return DEFAULT_PHONE_NUMBER;
  if (cleaned.startsWith("+")) return cleaned;
  if (cleaned.length === 10) return `+1${cleaned}`;
  if (cleaned.length === 11 && cleaned.startsWith("1")) return `+${cleaned}`;
  return cleaned;
}

export async function getRequestPhoneConfig(): Promise<PhoneConfig> {
  const { connection } = await import("next/server");
  await connection();
  return getPhoneConfig();
}

export function getPhoneConfig(): PhoneConfig {
  const number =
    readEnv("NEXT_PUBLIC_PHONE_NUMBER") ||
    readEnv("PHONE_NUMBER") ||
    DEFAULT_PHONE_NUMBER;
  const display =
    readEnv("NEXT_PUBLIC_PHONE_DISPLAY") ||
    readEnv("PHONE_DISPLAY") ||
    (number === DEFAULT_PHONE_NUMBER || toTel(number) === DEFAULT_PHONE_NUMBER
      ? DEFAULT_PHONE_DISPLAY
      : number);

  return {
    tel: toTel(number),
    display,
  };
}
