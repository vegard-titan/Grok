"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { StickyMobileCta } from "@/components/PhoneCta";
import type { PhoneConfig } from "@/lib/phone";

export function SiteChrome({
  children,
  phone,
}: {
  children: ReactNode;
  phone: PhoneConfig;
}) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  if (isAdmin) {
    return (
      <>
        <header className="border-b border-slate-800 bg-[#0F172A] text-white">
          <div className="container-site flex items-center justify-between py-4">
            <Link href="/" className="font-display text-2xl font-bold text-white no-underline">
              Brownsville Forklift Rental
            </Link>
            <span className="text-sm text-slate-300">Lead dashboard</span>
          </div>
        </header>
        <main className="flex-1">{children}</main>
      </>
    );
  }

  return (
    <>
      <Header phone={phone} />
      <main className="flex-1">{children}</main>
      <Footer phone={phone} />
      <StickyMobileCta phone={phone} />
    </>
  );
}
