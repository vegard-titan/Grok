import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { QuoteBand } from "@/components/QuoteBand";
import { LOCATIONS } from "@/lib/content";
import { breadcrumbJsonLd, itemListJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Forklift Rental Service Area | Brownsville & Rio Grande Valley",
  description:
    "Commercial forklift rental coverage for the Port of Brownsville, industrial parks, Los Fresnos, Harlingen, San Benito, and the Boca Chica / LNG corridor.",
  path: "/locations",
});

export default function LocationsIndexPage() {
  return (
    <div className="container-site py-10">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Service Area", path: "/locations" },
        ])}
      />
      <JsonLd
        data={itemListJsonLd(
          "Brownsville forklift rental service areas",
          LOCATIONS.map((item) => ({
            name: item.name,
            path: `/locations/${item.slug}`,
            description: item.summary,
          })),
        )}
      />
      <h1 className="font-display text-4xl font-bold md:text-5xl">
        Brownsville and Valley service corridors
      </h1>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
        Each corridor page covers access, typical work, and the equipment classes that
        actually fit the ground and the freight.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {LOCATIONS.map((item) => (
          <Link
            key={item.slug}
            href={`/locations/${item.slug}`}
            className="card p-5 no-underline hover:border-amber-400"
          >
            <h2 className="font-display text-3xl font-bold text-slate-900">{item.name}</h2>
            <p className="mt-2 text-slate-600 leading-7">{item.summary}</p>
          </Link>
        ))}
      </div>
      <QuoteBand sourcePage="/locations" />
    </div>
  );
}
