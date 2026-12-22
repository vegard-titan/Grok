import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { EQUIPMENT, HOME_FAQS, LOCATIONS, PRICE_ROWS } from "@/lib/content";
import { getRequestPhoneConfig } from "@/lib/phone";
import { faqJsonLd, itemListJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Brownsville Forklift Rental | Commercial Lifts for the Port & RGV",
  description:
    "Rent commercial forklifts, telehandlers, and warehouse lifts in Brownsville, TX. Port of Brownsville delivery, typical rate ranges, and same-day quote requests for fleets, construction, and logistics.",
  path: "/",
});

export default async function HomePage() {
  const phone = await getRequestPhoneConfig();

  return (
    <>
      <JsonLd data={faqJsonLd(HOME_FAQS)} />
      <JsonLd
        data={itemListJsonLd(
          "Brownsville forklift rental fleet",
          EQUIPMENT.map((item) => ({
            name: item.name,
            path: `/equipment/${item.slug}`,
            description: item.summary,
          })),
        )}
      />
      <section className="bg-[#0F172A] text-white">
        <div className="container-site grid gap-8 py-8 lg:grid-cols-[1.05fr_0.95fr] lg:py-14">
          <div className="order-2 lg:order-1">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-400">
              Brownsville · Port of Brownsville · Rio Grande Valley
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
              Commercial forklift rental for Brownsville job sites, docks, and yards
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">
              Warehouse trucks, high-capacity port lifts, rough-terrain forklifts,
              telehandlers, and cold-storage reach equipment for commercial fleets,
              construction, maritime cargo, and industrial warehousing.
            </p>
            <p className="mt-5">
              <a className="btn-amber" href={`tel:${phone.tel}`}>
                Call {phone.display}
              </a>
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                ["3,000–36,000+ lb", "Capacity bands"],
                ["Daily to project", "Rental terms"],
                ["Port to Harlingen", "Service corridor"],
              ].map(([value, label]) => (
                <div key={label} className="rounded border border-white/10 bg-white/5 p-3">
                  <p className="font-display text-2xl font-bold text-amber-400">{value}</p>
                  <p className="text-sm text-slate-300">{label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <QuoteForm sourcePage="/" compact />
          </div>
        </div>
      </section>

      <section className="container-site py-12">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-bold">Fleet overview</h2>
            <p className="mt-2 max-w-2xl text-slate-600">
              Specify capacity, mast, tires, and fuel. Each class page covers duty cycle,
              site limits, and the details a dispatcher needs.
            </p>
          </div>
          <Link href="/equipment" className="hidden font-semibold text-slate-800 md:inline">
            View all equipment
          </Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {EQUIPMENT.map((item) => (
            <Link
              key={item.slug}
              href={`/equipment/${item.slug}`}
              className="card p-5 no-underline hover:border-amber-400"
            >
              <p className="text-xs font-bold uppercase tracking-wide text-amber-600">
                {item.capacity}
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-slate-900">
                {item.name}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="container-site">
          <h2 className="font-display text-3xl font-bold">Brownsville and Valley coverage</h2>
          <p className="mt-2 max-w-3xl text-slate-600">
            Delivery planning changes between a Free Trade Bridge warehouse, a turning-basin
            terminal, and a Highway 4 construction pad. Use the corridor pages for access
            notes and typical equipment.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {LOCATIONS.map((item) => (
              <Link
                key={item.slug}
                href={`/locations/${item.slug}`}
                className="card p-5 no-underline hover:border-amber-400"
              >
                <h3 className="font-display text-2xl font-bold text-slate-900">{item.name}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-site py-12">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-bold">Typical rate ranges</h2>
            <p className="mt-2 max-w-2xl text-slate-600">
              Planning ranges only. Actual quotes depend on capacity, attachments, delivery,
              and fleet availability.
            </p>
          </div>
          <Link href="/pricing" className="font-semibold text-slate-800">
            Full pricing guide
          </Link>
        </div>
        <div className="card mt-6 overflow-x-auto">
          <table className="spec-table min-w-[720px]">
            <thead>
              <tr>
                <th>Class</th>
                <th className="rate">Daily</th>
                <th className="rate">Weekly</th>
                <th className="rate">Monthly</th>
              </tr>
            </thead>
            <tbody>
              {PRICE_ROWS.slice(0, 5).map((row) => (
                <tr key={row.className}>
                  <td>
                    <span className="font-semibold">{row.className}</span>
                    <span className="block text-sm text-slate-500">{row.capacity}</span>
                  </td>
                  <td className="rate">{row.daily}</td>
                  <td className="rate">{row.weekly}</td>
                  <td className="rate">{row.monthly}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="container-site grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-bold">Rapid dispatch process</h2>
            <ol className="mt-5 space-y-4">
              {[
                ["1", "Send the load and the site", "Capacity, fuel, duration, ZIP, and date let dispatch reject a mismatch before a truck is loaded."],
                ["2", "Confirm the machine", "Tire type, mast, charger or LP plan, and any port or energy-site access rules are checked against the request."],
                ["3", "Deliver and walk the unit", "The receiving contact inspects the data plate, safety devices, and existing condition before the truck goes to work."],
                ["4", "Extend or pick up", "Daily rentals can convert to weekly or monthly if the job runs long."],
              ].map(([step, title, copy]) => (
                <li key={step} className="flex gap-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded bg-amber-500 font-display text-lg font-bold text-slate-950">
                    {step}
                  </span>
                  <div>
                    <p className="font-semibold">{title}</p>
                    <p className="text-sm leading-6 text-slate-600">{copy}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold">Trust and safety specs</h2>
            <div className="card mt-5 overflow-hidden">
              <table className="spec-table">
                <tbody>
                  <tr>
                    <th>Operator duty</th>
                    <td>Employer trains and evaluates operators under OSHA 29 CFR 1910.178</td>
                  </tr>
                  <tr>
                    <th>Delivery check</th>
                    <td>Data plate, forks, mast, tires, safety devices, and existing damage</td>
                  </tr>
                  <tr>
                    <th>Capacity rule</th>
                    <td>Rate the truck at the actual load center and with any attachment installed</td>
                  </tr>
                  <tr>
                    <th>Site rule</th>
                    <td>Cushion tires stay on sound indoor floors; yards and ports need pneumatics</td>
                  </tr>
                  <tr>
                    <th>Commercial use</th>
                    <td>Built for fleets, contractors, terminals, plants, and warehouses</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-slate-600">
              Read the{" "}
              <Link href="/guides/osha-jobsite-delivery-checklist">
                OSHA and jobsite delivery checklist
              </Link>{" "}
              before the truck arrives.
            </p>
          </div>
        </div>
      </section>

      <section className="container-site py-12">
        <h2 className="font-display text-3xl font-bold">Brownsville forklift rental FAQ</h2>
        <div className="mt-5">
          <FaqList faqs={HOME_FAQS} />
        </div>
      </section>
    </>
  );
}
