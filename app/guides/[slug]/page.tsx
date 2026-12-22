import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { QuoteBand } from "@/components/QuoteBand";
import { GUIDES, getGuide } from "@/lib/content";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getGuide(slug);
  if (!item) return {};
  return pageMetadata({
    title: item.title,
    description: item.description,
    path: `/guides/${item.slug}`,
    ogType: "article",
  });
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getGuide(slug);
  if (!item) notFound();

  return (
    <div className="container-site py-10">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
          { name: item.name, path: `/guides/${item.slug}` },
        ])}
      />
      <JsonLd data={faqJsonLd(item.faqs)} />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Guides", href: "/guides" },
          { name: item.name },
        ]}
      />
      <h1 className="mt-4 font-display text-4xl font-bold md:text-5xl">{item.name}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">{item.summary}</p>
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
      <div className="mt-10">
        <h2 className="font-display text-3xl font-bold">FAQ</h2>
        <div className="mt-4">
          <FaqList faqs={item.faqs} />
        </div>
      </div>
      <QuoteBand sourcePage={`/guides/${item.slug}`} />
    </div>
  );
}
