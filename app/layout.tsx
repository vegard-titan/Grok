import type { Metadata } from "next";
import { Barlow_Condensed, Source_Sans_3 } from "next/font/google";
import { JsonLd } from "@/components/JsonLd";
import { SiteAnalytics } from "@/components/SiteAnalytics";
import { SiteChrome } from "@/components/SiteChrome";
import { localBusinessJsonLd } from "@/lib/seo";
import { SITE } from "@/lib/site";
import "./globals.css";

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-barlow",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-source",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Brownsville Forklift Rental | Commercial Lifts for the Port & RGV",
    template: "%s | Brownsville Forklift Rental",
  },
  description: SITE.description,
  alternates: { canonical: SITE.url },
  openGraph: {
    siteName: SITE.name,
    locale: SITE.locale,
    type: "website",
    url: SITE.url,
  },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { getRequestPhoneConfig } = await import("@/lib/phone");
  const phone = await getRequestPhoneConfig();

  return (
    <html lang="en" className={`${barlow.variable} ${sourceSans.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-[#F8FAFC] text-slate-900">
        <JsonLd data={localBusinessJsonLd(phone)} />
        <SiteChrome phone={phone}>{children}</SiteChrome>
        <SiteAnalytics />
      </body>
    </html>
  );
}
