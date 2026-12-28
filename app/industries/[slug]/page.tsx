import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { QuoteBand } from "@/components/QuoteBand";
import { RichParagraph } from "@/components/RichParagraph";
import { INDUSTRIES, getEquipment, getIndustry, getLocation } from "@/lib/content";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return INDUSTRIES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getIndustry(slug);
  if (!item) return {};
  return pageMetadata({
    title: item.title,
    description: item.description,
    path: `/industries/${item.slug}`,
    absoluteTitle: item.absoluteTitle,
  });
}

export default async function IndustryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getIndustry(slug);
  if (!item) notFound();

  return (
    <div className="container-site py-10">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
          { name: item.name, path: `/industries/${item.slug}` },
        ])}
      />
      <JsonLd data={faqJsonLd(item.faqs)} />
      <JsonLd
        data={serviceJsonLd({
          name: `${item.name} forklift rental`,
          description: item.description,
          path: `/industries/${item.slug}`,
        })}
      />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Industries", href: "/industries" },
          { name: item.name },
        ]}
      />
      <h1 className="mt-4 font-display text-4xl font-bold md:text-5xl">{item.h1 ?? item.name}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">{item.summary}</p>
      <div className="prose-site mt-10 max-w-3xl">
        {item.sections.map((section) => (
          <section key={section.heading} className="mb-8">
            <h2 className="font-display text-3xl font-bold text-slate-900">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <RichParagraph key={paragraph} text={paragraph} />
            ))}
          </section>
        ))}
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div>
          <h2 className="font-display text-2xl font-bold">Related equipment</h2>
          <ul className="mt-3 space-y-2">
            {item.relatedEquipment.map((equipmentSlug) => {
              const equipment = getEquipment(equipmentSlug);
              if (!equipment) return null;
              return (
                <li key={equipmentSlug}>
                  <Link href={`/equipment/${equipment.slug}`}>{equipment.name}</Link>
                </li>
              );
            })}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-2xl font-bold">Related locations</h2>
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
      </div>
      <div className="mt-10">
        <h2 className="font-display text-3xl font-bold">FAQ</h2>
        <div className="mt-4">
          <FaqList faqs={item.faqs} />
        </div>
      </div>
      <QuoteBand sourcePage={`/industries/${item.slug}`} />
    </div>
  );
}
