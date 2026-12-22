import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { QuoteBand } from "@/components/QuoteBand";
import { EQUIPMENT, getEquipment, getIndustry, getLocation } from "@/lib/content";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  pageMetadata,
  serviceJsonLd,
} from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return EQUIPMENT.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getEquipment(slug);
  if (!item) return {};
  return pageMetadata({
    title: item.title,
    description: item.description,
    path: `/equipment/${item.slug}`,
  });
}

export default async function EquipmentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getEquipment(slug);
  if (!item) notFound();

  return (
    <div className="container-site py-10">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Equipment", path: "/equipment" },
          { name: item.name, path: `/equipment/${item.slug}` },
        ])}
      />
      <JsonLd data={faqJsonLd(item.faqs)} />
      <JsonLd
        data={serviceJsonLd({
          name: `${item.name} rental in Brownsville, TX`,
          description: item.description,
          path: `/equipment/${item.slug}`,
        })}
      />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Equipment", href: "/equipment" },
          { name: item.shortName },
        ]}
      />
      <h1 className="mt-4 font-display text-4xl font-bold md:text-5xl">{item.name}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">{item.summary}</p>
      <div className="card mt-8 overflow-hidden">
        <table className="spec-table">
          <tbody>
            {item.specs.map((row) => (
              <tr key={row.label}>
                <th>{row.label}</th>
                <td>{row.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="prose-site mt-10 max-w-3xl">
        {item.sections.map((section) => (
          <section key={section.heading} className="mb-8">
            <h2 className="font-display text-3xl font-bold text-slate-900">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.bullets ? (
              <ul>
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div>
          <h2 className="font-display text-2xl font-bold">Related service areas</h2>
          <ul className="mt-3 space-y-2">
            {item.relatedLocations.map((locationSlug) => {
              const location = getLocation(locationSlug);
              if (!location) return null;
              return (
                <li key={locationSlug}>
                  <Link href={`/locations/${location.slug}`}>{location.name}</Link>
                </li>
              );
            })}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-2xl font-bold">Related industries</h2>
          <ul className="mt-3 space-y-2">
            {item.relatedIndustries.map((industrySlug) => {
              const industry = getIndustry(industrySlug);
              if (!industry) return null;
              return (
                <li key={industrySlug}>
                  <Link href={`/industries/${industry.slug}`}>{industry.name}</Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <div className="mt-10">
        <h2 className="font-display text-3xl font-bold">FAQ</h2>
        <div className="mt-4">
          <FaqList faqs={item.faqs} />
        </div>
      </div>
      <QuoteBand
        sourcePage={`/equipment/${item.slug}`}
        defaultEquipment={
          item.slug === "warehouse-counterbalance-forklifts"
            ? "Warehouse counterbalance forklift"
            : item.slug === "heavy-duty-high-capacity-forklifts"
              ? "High-capacity forklift (15,000 lb+)"
              : item.slug === "rough-terrain-forklifts"
                ? "Rough-terrain forklift"
                : item.slug === "telehandlers-material-handlers"
                  ? "Telehandler / material handler"
                  : item.slug === "electric-reach-trucks-narrow-aisle"
                    ? "Electric reach truck / narrow-aisle"
                    : "Pallet jack / warehouse attachment"
        }
      />
    </div>
  );
}
