import Link from "next/link";
import { QuoteForm } from "@/components/QuoteForm";
import { getRequestPhoneConfig } from "@/lib/phone";

export async function QuoteBand({
  sourcePage,
  defaultEquipment,
}: {
  sourcePage: string;
  defaultEquipment?: string;
}) {
  const phone = await getRequestPhoneConfig();

  return (
    <section className="mt-12 rounded-xl bg-[#0F172A] p-5 text-white md:p-8">
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="font-display text-3xl font-bold">Need a truck on site?</p>
          <p className="mt-3 text-slate-300 leading-7">
            Send capacity, fuel, duration, and the delivery ZIP. Commercial requests for
            Brownsville, the Port, and the Valley corridor are reviewed for same-day or
            scheduled dispatch.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a className="btn-amber" href={`tel:${phone.tel}`}>
              Call {phone.display}
            </a>
            <Link href="/quote" className="btn-ghost">
              Open the full quote page
            </Link>
          </div>
        </div>
        <QuoteForm sourcePage={sourcePage} defaultEquipment={defaultEquipment} compact />
      </div>
    </section>
  );
}
