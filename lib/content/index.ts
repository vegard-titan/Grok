export * from "@/lib/content/types";
export * from "@/lib/content/equipment";
export * from "@/lib/content/locations";
export * from "@/lib/content/industries";
export * from "@/lib/content/guides";
export * from "@/lib/content/pricing";
export * from "@/lib/content/faqs";

export const EQUIPMENT_OPTIONS = [
  "Warehouse counterbalance forklift",
  "High-capacity forklift (15,000 lb+)",
  "Rough-terrain forklift",
  "Telehandler / material handler",
  "Electric reach truck / narrow-aisle",
  "Pallet jack / warehouse attachment",
  "Not sure — need a recommendation",
] as const;

export const DURATION_OPTIONS = [
  "Daily",
  "Weekly",
  "Monthly",
  "Long-term / project",
] as const;

export const FUEL_OPTIONS = [
  "No preference",
  "Electric",
  "LP propane",
  "Diesel",
] as const;

export const CAPACITY_OPTIONS = [
  "Under 5,000 lb",
  "5,000–8,000 lb",
  "8,000–15,000 lb",
  "15,000–25,000 lb",
  "25,000–36,000+ lb",
  "Not sure",
] as const;
