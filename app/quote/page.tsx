import { QuoteForm } from "@/components/QuoteForm";
import { getRequestPhoneConfig } from "@/lib/phone";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Request a Forklift Rental Quote in Brownsville, TX",
  description:
    "Submit a commercial forklift rental quote for Brownsville, the Port of Brownsville, or the Rio Grande Valley. Include capacity, fuel, duration, delivery ZIP, and date.",
  path: "/quote",
});

export default async function QuotePage() {
  const phone = await getRequestPhoneConfig();

  return (
    <div className="container-site grid gap-8 py-10 lg:grid-cols-[0.85fr_1.15fr]">
      <div>
        <h1 className="font-display text-4xl font-bold md:text-5xl">
          Request a commercial rental quote
        </h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          Use this form for warehouse fleets, construction, port logistics, cold storage,
          and short-term replacements. The more exact the capacity, site, and date, the
          faster a matching unit can be confirmed.
        </p>
        <ul className="mt-6 space-y-2 text-slate-700">
          <li>Daily, weekly, monthly, and long-term project terms</li>
          <li>Port, industrial park, and jobsite delivery notes welcome</li>
          <li>Attachments and cold-storage requirements should be listed in the notes</li>
        </ul>
        <p className="mt-6">
          <a className="btn-amber" href={`tel:${phone.tel}`}>
            Call {phone.display}
          </a>
        </p>
      </div>
      <QuoteForm sourcePage="/quote" />
    </div>
  );
}
