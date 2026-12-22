import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { QuoteBand } from "@/components/QuoteBand";
import { EQUIPMENT } from "@/lib/content";
import { breadcrumbJsonLd, itemListJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Forklift Rental Fleet in Brownsville, TX",
  description:
    "Browse commercial forklift rental classes for Brownsville: warehouse counterbalance, high-capacity, rough-terrain, telehandlers, reach trucks, pallet jacks, and attachments.",
  path: "/equipment",
});

export default function EquipmentIndexPage() {
  return (
    <div className="container-site py-10">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Equipment", path: "/equipment" },
        ])}
      />
      <JsonLd
        data={itemListJsonLd(
          "Brownsville commercial forklift rental fleet",
          EQUIPMENT.map((item) => ({
            name: item.name,
            path: `/equipment/${item.slug}`,
            description: item.summary,
          })),
        )}
      />
      <h1 className="font-display text-4xl font-bold md:text-5xl">Commercial rental fleet</h1>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
        Choose the class that matches the load, surface, and aisle. Each page lists
        capacity, fuel, tire, and site constraints used on Brownsville and Valley jobs.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {EQUIPMENT.map((item) => (
          <Link
            key={item.slug}
            href={`/equipment/${item.slug}`}
            className="card p-5 no-underline hover:border-amber-400"
          >
            <p className="text-xs font-bold uppercase tracking-wide text-amber-600">
              {item.capacity} · {item.fuels}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-slate-900">{item.name}</h2>
            <p className="mt-2 text-slate-600 leading-7">{item.summary}</p>
          </Link>
        ))}
      </div>
      <QuoteBand sourcePage="/equipment" />
    </div>
  );
}
