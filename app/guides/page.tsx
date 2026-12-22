import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { GUIDES } from "@/lib/content";
import { breadcrumbJsonLd, itemListJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Forklift Buyer Guides for Brownsville Commercial Rentals",
  description:
    "Buyer guides for choosing forklift capacity, mast height, tires, fuel type, and OSHA jobsite delivery checks for Brownsville commercial rentals.",
  path: "/guides",
});

export default function GuidesIndexPage() {
  return (
    <div className="container-site py-10">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
        ])}
      />
      <JsonLd
        data={itemListJsonLd(
          "Brownsville forklift rental buyer guides",
          GUIDES.map((item) => ({
            name: item.name,
            path: `/guides/${item.slug}`,
            description: item.summary,
          })),
        )}
      />
      <h1 className="font-display text-4xl font-bold md:text-5xl">Buyer guides</h1>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
        Use these guides to specify the truck before you request a quote. Better
        specifications produce faster, safer dispatches.
      </p>
      <div className="mt-8 grid gap-4">
        {GUIDES.map((item) => (
          <Link
            key={item.slug}
            href={`/guides/${item.slug}`}
            className="card p-5 no-underline hover:border-amber-400"
          >
            <h2 className="font-display text-3xl font-bold text-slate-900">{item.name}</h2>
            <p className="mt-2 text-slate-600 leading-7">{item.summary}</p>
          </Link>
        ))}
        <Link href="/pricing" className="card p-5 no-underline hover:border-amber-400">
          <h2 className="font-display text-3xl font-bold text-slate-900">
            Brownsville forklift rental pricing guide
          </h2>
          <p className="mt-2 text-slate-600 leading-7">
            Typical daily, weekly, and monthly market ranges by class and capacity.
          </p>
        </Link>
      </div>
    </div>
  );
}
