import Link from "next/link";
import { EQUIPMENT, GUIDES, INDUSTRIES, LOCATIONS } from "@/lib/content";
import type { PhoneConfig } from "@/lib/phone";
import { SITE } from "@/lib/site";

export function Footer({ phone }: { phone: PhoneConfig }) {
  return (
    <footer className="mt-16 bg-[#0F172A] pb-24 text-slate-300 md:pb-10">
      <div className="container-site grid gap-8 py-12 md:grid-cols-4">
        <div>
          <p className="font-display text-2xl font-bold text-white">{SITE.name}</p>
          <p className="mt-3 text-sm leading-6">
            Commercial forklift, telehandler, and warehouse equipment inquiries for
            Brownsville, the Port of Brownsville, and the Rio Grande Valley industrial
            corridor. Requests are reviewed and routed to an exclusive local rental partner
            for availability, delivery, and contract terms.
          </p>
          <p className="mt-4 text-sm">
            Call{" "}
            <a href={`tel:${phone.tel}`} className="font-semibold text-amber-400 no-underline">
              {phone.display}
            </a>
          </p>
        </div>
        <div>
          <p className="font-display text-lg font-bold text-white">Equipment</p>
          <ul className="mt-3 space-y-2 text-sm">
            {EQUIPMENT.map((item) => (
              <li key={item.slug}>
                <Link href={`/equipment/${item.slug}`} className="text-slate-300 no-underline hover:text-amber-400">
                  {item.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-display text-lg font-bold text-white">Service area</p>
          <ul className="mt-3 space-y-2 text-sm">
            {LOCATIONS.map((item) => (
              <li key={item.slug}>
                <Link href={`/locations/${item.slug}`} className="text-slate-300 no-underline hover:text-amber-400">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-display text-lg font-bold text-white">Plan the rental</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/pricing" className="text-slate-300 no-underline hover:text-amber-400">
                Pricing guide
              </Link>
            </li>
            {GUIDES.map((item) => (
              <li key={item.slug}>
                <Link href={`/guides/${item.slug}`} className="text-slate-300 no-underline hover:text-amber-400">
                  {item.name}
                </Link>
              </li>
            ))}
            {INDUSTRIES.map((item) => (
              <li key={item.slug}>
                <Link href={`/industries/${item.slug}`} className="text-slate-300 no-underline hover:text-amber-400">
                  {item.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/quote" className="text-slate-300 no-underline hover:text-amber-400">
                Request a quote
              </Link>
            </li>
            <li>
              <a href={`tel:${phone.tel}`} className="text-slate-300 no-underline hover:text-amber-400">
                {phone.display}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-4 text-xs text-slate-400 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} {SITE.name}. Commercial inquiries only.</p>
          <p>Rates published on this site are typical market ranges, not binding quotes.</p>
        </div>
      </div>
    </footer>
  );
}
