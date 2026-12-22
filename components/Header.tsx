import Link from "next/link";
import { NAV, SITE } from "@/lib/site";
import { HeaderCta } from "@/components/PhoneCta";
import type { PhoneConfig } from "@/lib/phone";

export function Header({ phone }: { phone: PhoneConfig }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-800 bg-[#0F172A] text-white">
      <div className="hidden border-b border-white/10 bg-[#0b1220] text-xs text-slate-300 md:block">
        <div className="container-site flex flex-wrap items-center justify-between gap-2 py-2">
          <p>Commercial rentals · Brownsville · Port of Brownsville · Rio Grande Valley</p>
          <p>
            <a href={`tel:${phone.tel}`} className="text-slate-300 no-underline hover:text-amber-400">
              {phone.display}
            </a>
            {" · "}
            Daily · Weekly · Monthly · Project terms
          </p>
        </div>
      </div>
      <div className="container-site flex items-center justify-between gap-4 py-3">
        <Link href="/" className="flex items-center gap-3 no-underline">
          <span className="grid h-10 w-10 place-items-center rounded bg-amber-500 font-display text-lg font-bold text-slate-950">
            BF
          </span>
          <span>
            <span className="block font-display text-lg font-bold leading-none tracking-wide sm:text-xl">
              {SITE.name}
            </span>
            <span className="hidden text-xs text-slate-300 sm:inline">Brownsville, TX industrial rentals</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-5 text-sm font-semibold lg:flex">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="text-slate-100 no-underline hover:text-amber-400">
              {item.label}
            </Link>
          ))}
        </nav>
        <HeaderCta phone={phone} />
      </div>
      <nav className="container-site flex flex-wrap gap-x-4 gap-y-2 pb-3 text-sm font-semibold lg:hidden">
        {NAV.map((item) => (
          <Link key={item.href} href={item.href} className="text-slate-100 no-underline">
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
