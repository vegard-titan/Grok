import type { Metadata } from "next";
import { SITE, absoluteUrl } from "@/lib/site";
import { getPhoneConfig } from "@/lib/phone";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  ogType?: "website" | "article";
  absoluteTitle?: boolean;
};

export function pageMetadata({
  title,
  description,
  path,
  ogType = "website",
  absoluteTitle = false,
}: PageMeta): Metadata {
  const url = absoluteUrl(path);
  const fullTitle =
    absoluteTitle || title.includes(SITE.name) ? title : `${title} | ${SITE.name}`;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE.name,
      locale: SITE.locale,
      type: ogType,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}

export function localBusinessJsonLd(phone = getPhoneConfig()) {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": `${SITE.url}/#business`,
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    areaServed: [
      { "@type": "City", name: "Brownsville", containedInPlace: "Texas" },
      { "@type": "AdministrativeArea", name: "Cameron County, Texas" },
      { "@type": "Place", name: "Port of Brownsville" },
      { "@type": "Place", name: "Rio Grande Valley" },
      { "@type": "City", name: "Harlingen" },
      { "@type": "City", name: "San Benito" },
      { "@type": "City", name: "Los Fresnos" },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Brownsville",
      addressRegion: "TX",
      addressCountry: "US",
    },
    telephone: phone.tel,
    priceRange: "$$",
    knowsAbout: [
      "Forklift rental",
      "Telehandler rental",
      "Warehouse equipment rental",
      "Port cargo handling equipment",
    ],
  };
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function itemListJsonLd(
  name: string,
  items: { name: string; path: string; description?: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.path),
      description: item.description,
    })),
  };
}

export function serviceJsonLd(input: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    provider: { "@id": `${SITE.url}/#business` },
    areaServed: {
      "@type": "City",
      name: "Brownsville",
      containedInPlace: { "@type": "State", name: "Texas" },
    },
    serviceType: "Commercial equipment rental",
  };
}
