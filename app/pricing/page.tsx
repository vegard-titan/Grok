import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { QuoteBand } from "@/components/QuoteBand";
import { PRICE_ROWS, PRICING_FAQS } from "@/lib/content";
import { breadcrumbJsonLd, faqJsonLd, itemListJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Brownsville Forklift Rental Pricing Guide | Daily, Weekly, Monthly",
  description:
    "Typical Brownsville forklift rental price ranges by class and capacity. Daily, weekly, and monthly planning estimates for warehouse, high-capacity, rough-terrain, telehandler, and reach equipment.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <div className="container-site py-10">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Pricing", path: "/pricing" },
        ])}
      />
      <JsonLd data={faqJsonLd(PRICING_FAQS)} />
      <JsonLd
        data={itemListJsonLd(
          "Brownsville forklift rental price classes",
          PRICE_ROWS.map((row) => ({
            name: `${row.className} (${row.capacity})`,
            path: "/pricing",
            description: `Typical daily ${row.daily}, weekly ${row.weekly}, monthly ${row.monthly}`,
          })),
        )}
      />
      <p className="text-sm font-semibold uppercase tracking-wide text-amber-600">
        Planning guide
      </p>
      <h1 className="mt-2 font-display text-4xl font-bold md:text-5xl">
        Brownsville forklift rental pricing
      </h1>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
        The table below shows typical U.S. commercial market ranges for planning a
        Brownsville or Rio Grande Valley rental. These are not quotes. Delivery, fuel,
        damage waiver, attachments, and current fleet availability change the final number.
      </p>
      <div className="card mt-8 overflow-x-auto">
        <table className="spec-table min-w-[860px]">
          <thead>
            <tr>
              <th>Equipment class</th>
              <th>Capacity</th>
              <th className="rate">Daily</th>
              <th className="rate">Weekly</th>
              <th className="rate">Monthly</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {PRICE_ROWS.map((row) => (
              <tr key={row.className}>
                <td className="font-semibold">{row.className}</td>
                <td>{row.capacity}</td>
                <td className="rate">{row.daily}</td>
                <td className="rate">{row.weekly}</td>
                <td className="rate">{row.monthly}</td>
                <td>{row.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="prose-site mt-8 max-w-3xl">
        <h2 className="font-display text-3xl font-bold text-slate-900">How to read these ranges</h2>
        <p>
          Daily rates fit breakdowns and vessel windows. Weekly rates fit short projects
          and repair gaps. Monthly rates usually win once a truck will stay past three
          weeks. High-capacity, telehandler, and cold-storage units move more with
          availability and transport than a 5,000 lb warehouse forklift does.
        </p>
        <p>
          For specification help before you request a number, read{" "}
          <Link href="/guides/choose-lift-capacity-mast-height-tire-type">
            how to choose capacity, mast height, and tires
          </Link>{" "}
          and the{" "}
          <Link href="/guides/fuel-type-electric-propane-diesel">fuel type guide</Link>.
        </p>
      </div>
      <div className="mt-10">
        <h2 className="font-display text-3xl font-bold">Pricing FAQ</h2>
        <div className="mt-4">
          <FaqList faqs={PRICING_FAQS} />
        </div>
      </div>
      <QuoteBand sourcePage="/pricing" />
    </div>
  );
}
