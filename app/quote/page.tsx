import { QuoteForm } from "@/components/QuoteForm";
import { getRequestPhoneConfig } from "@/lib/phone";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Request a Forklift Rental Quote in Brownsville, TX",
  description:
    "Submit a commercial forklift rental quote for Brownsville, the Port of Brownsville, or the Rio Grande Valley. Include capacity, fuel, duration, delivery ZIP, and date.",
  path: "/quote",
});

const AFTER_SUBMIT_STEPS = [
  [
    "1",
    "Dispatch reviews the request",
    "Equipment type, lift capacity, fuel, duration, delivery ZIP, and date are checked against the Brownsville and Valley fleet before a truck is promised.",
  ],
  [
    "2",
    "A dispatcher follows up",
    "You get a phone or email reply confirming availability, the delivery window, and any site-access notes such as gates, docks, or indoor charging.",
  ],
  [
    "3",
    "The quote covers term and delivery",
    "If a matching unit is free, the quote lists daily, weekly, monthly, or project terms plus delivery and pickup. If not, dispatch says so and offers the closest available class.",
  ],
] as const;

const PRICING_DETAILS = [
  ["Lift capacity", "The heaviest load and load center decide the truck class."],
  ["Indoor or outdoor use", "Cushion, pneumatic, and electric units are not interchangeable."],
  ["Rental duration", "Daily, weekly, monthly, and project terms price differently."],
  ["Delivery ZIP", "Harlingen, port, and jobsite miles are planned from the ZIP and address."],
] as const;

export default async function QuotePage() {
  const phone = await getRequestPhoneConfig();

  return (
    <div className="container-site py-10">
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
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

      <section className="mt-12">
        <h2 className="font-display text-3xl font-bold">What happens after you submit</h2>
        <p className="mt-3 max-w-3xl text-lg leading-8 text-slate-600">
          A quote request is a dispatch review, not an automatic reservation. Complete
          requests sent during business hours are typically reviewed the same business day.
          Same-day delivery still depends on a matching unit in fleet and a site that can
          receive it.
        </p>
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {AFTER_SUBMIT_STEPS.map(([step, title, copy]) => (
            <li key={step} className="card p-5">
              <span className="grid h-9 w-9 place-items-center rounded bg-amber-500 font-display text-lg font-bold text-slate-950">
                {step}
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{copy}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-3xl font-bold">Details that speed up pricing</h2>
        <p className="mt-3 max-w-3xl text-slate-600 leading-7">
          Incomplete requests wait. These four facts let dispatch price the rental without a
          second round of questions.
        </p>
        <div className="card mt-6 overflow-hidden">
          <table className="spec-table">
            <tbody>
              {PRICING_DETAILS.map(([label, value]) => (
                <tr key={label}>
                  <th>{label}</th>
                  <td>{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-600">
          Add mast height, aisle width, attachments, cold-storage temperature, and gate
          instructions in the project notes. High-capacity trucks, cold-storage reach
          trucks, and specialty attachments take longer to confirm than a 5,000 lb warehouse
          forklift.
        </p>
      </section>
    </div>
  );
}
