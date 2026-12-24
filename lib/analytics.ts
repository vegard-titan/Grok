export const DEFAULT_GA_MEASUREMENT_ID = "G-B6YV2TFWM6";

export function getGaMeasurementId(): string {
  return process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || DEFAULT_GA_MEASUREMENT_ID;
}

export function isAdminPath(pathname: string | null | undefined): boolean {
  return Boolean(pathname?.startsWith("/admin"));
}
