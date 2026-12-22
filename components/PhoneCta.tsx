"use client";

import { useEffect, useState } from "react";
import { getPhoneConfig, type PhoneConfig } from "@/lib/phone";

export function usePhoneConfig(initialPhone?: PhoneConfig) {
  const [phone, setPhone] = useState<PhoneConfig>(
    initialPhone ?? getPhoneConfig(),
  );

  useEffect(() => {
    let cancelled = false;
    fetch("/api/site-config")
      .then((res) => res.json())
      .then((data: { phone: PhoneConfig }) => {
        if (!cancelled && data.phone?.tel) setPhone(data.phone);
      })
      .catch(() => {
        // Keep the default or server-provided number if the config request fails.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return phone;
}

export function HeaderCta({ phone: initialPhone }: { phone?: PhoneConfig }) {
  const phone = usePhoneConfig(initialPhone);

  return (
    <a className="btn-amber whitespace-nowrap px-3 py-2 text-sm" href={`tel:${phone.tel}`}>
      Call {phone.display}
    </a>
  );
}

export function StickyMobileCta({ phone: initialPhone }: { phone?: PhoneConfig }) {
  const phone = usePhoneConfig(initialPhone);

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 p-3 backdrop-blur md:hidden">
      <a className="btn-amber w-full" href={`tel:${phone.tel}`}>
        Call {phone.display}
      </a>
    </div>
  );
}

export function PhoneLink({
  phone: initialPhone,
  className = "btn-amber",
  prefix = "Call ",
}: {
  phone?: PhoneConfig;
  className?: string;
  prefix?: string;
}) {
  const phone = usePhoneConfig(initialPhone);

  return (
    <a className={className} href={`tel:${phone.tel}`}>
      {prefix}
      {phone.display}
    </a>
  );
}
