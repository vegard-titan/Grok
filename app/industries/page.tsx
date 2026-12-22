import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { QuoteBand } from "@/components/QuoteBand";
import { INDUSTRIES } from "@/lib/content";
import { breadcrumbJsonLd, itemListJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Forklift Rental by Industry | Port, LNG, Warehouse, Manufacturing",
  description:
    "Industry rental guides for Port of Brownsville cargo, LNG construction, cross-border warehousing, manufacturing yards, and emergency short-term forklift coverage.",
  path: "/industries",
});

export default function IndustriesIndexPage() {
  return (
    <div className="container-site py-10">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
        ])}
      />
      <JsonLd
        data={itemListJsonLd(
          "Brownsville forklift rental industries",
          INDUSTRIES.map((item) => ({
            name: item.name,
            path: `/industries/${item.slug}`,
            description: item.summary,
          })),
        )}
      />
      <h1 className="font-display text-4xl font-bold md:text-5xl">Industry rental guides</h1>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
        Port cargo, energy construction, cold storage, plant yards, and emergency
        replacements each need a different machine and a different dispatch plan.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {INDUSTRIES.map((item) => (
          <Link
            key={item.slug}
            href={`/industries/${item.slug}`}
            className="card p-5 no-underline hover:border-amber-400"
          >
            <h2 className="font-display text-3xl font-bold text-slate-900">{item.name}</h2>
            <p className="mt-2 text-slate-600 leading-7">{item.summary}</p>
          </Link>
        ))}
      </div>
      <QuoteBand sourcePage="/industries" />
    </div>
  );
}
