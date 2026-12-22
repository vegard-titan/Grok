export const SITE = {
  name: "Brownsville Forklift Rental",
  legalName: "Brownsville Forklift Rental",
  domain: "brownsvilleforkliftrental.com",
  url: "https://brownsvilleforkliftrental.com",
  tagline: "Commercial forklift rental for Brownsville and the Rio Grande Valley",
  description:
    "Commercial forklift, telehandler, and warehouse lift rental for Brownsville, the Port of Brownsville, and the Rio Grande Valley industrial corridor. Request a quote for daily, weekly, monthly, and project rentals.",
  locale: "en_US",
  city: "Brownsville",
  region: "TX",
  country: "US",
} as const;

export const NAV = [
  { href: "/equipment", label: "Equipment" },
  { href: "/locations", label: "Service Area" },
  { href: "/industries", label: "Industries" },
  { href: "/pricing", label: "Pricing" },
  { href: "/guides", label: "Guides" },
  { href: "/quote", label: "Get a Quote" },
] as const;

export function absoluteUrl(path = "/"): string {
  if (path.startsWith("http")) return path;
  return `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;
}
