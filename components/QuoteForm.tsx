"use client";

import { FormEvent, useMemo, useRef, useState } from "react";
import { trackGenerateLead } from "@/components/SiteAnalytics";
import {
  CAPACITY_OPTIONS,
  DURATION_OPTIONS,
  EQUIPMENT_OPTIONS,
  FUEL_OPTIONS,
} from "@/lib/content";

type QuoteFormProps = {
  sourcePage: string;
  defaultEquipment?: string;
  compact?: boolean;
};

const fieldClass =
  "mt-1 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-amber-500";

export function QuoteForm({
  sourcePage,
  defaultEquipment,
  compact = false,
}: QuoteFormProps) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");
  const messageRef = useRef<HTMLParagraphElement>(null);
  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, sourcePage }),
      });
      const data = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !data.ok) {
        throw new Error(data.error || "Unable to submit the request.");
      }
      form.reset();
      trackGenerateLead(sourcePage);
      setStatus("success");
      setMessage(
        "Request received. A dispatcher will review the equipment, site, and date and follow up with availability.",
      );
      requestAnimationFrame(() => {
        messageRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Unable to submit the request.");
      requestAnimationFrame(() => {
        messageRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }
  }

  return (
    <form onSubmit={onSubmit} className="card p-4 shadow-sm md:p-5">
      <div className="mb-4">
        <p className="font-display text-2xl font-bold text-slate-900">Request a rental quote</p>
        <p className="mt-1 text-sm text-slate-600">
          Commercial fleets, construction, port logistics, and warehousing. Include capacity,
          site, and date for a faster match.
        </p>
      </div>
      <div className={`grid gap-3 ${compact ? "md:grid-cols-2" : "md:grid-cols-2"}`}>
        <label className="text-sm font-semibold text-slate-700">
          Equipment type
          <select
            name="equipmentType"
            required
            defaultValue={defaultEquipment ?? ""}
            className={fieldClass}
          >
            <option value="" disabled>
              Select equipment
            </option>
            {EQUIPMENT_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-semibold text-slate-700">
          Required capacity
          <select name="requiredCapacity" className={fieldClass} defaultValue="">
            <option value="">Select capacity</option>
            {CAPACITY_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-semibold text-slate-700">
          Fuel preference
          <select name="fuelPreference" className={fieldClass} defaultValue="No preference">
            {FUEL_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-semibold text-slate-700">
          Rental duration
          <select name="rentalDuration" required className={fieldClass} defaultValue="">
            <option value="" disabled>
              Daily, weekly, monthly, or long-term
            </option>
            {DURATION_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-semibold text-slate-700">
          Delivery location
          <input
            name="deliveryLocation"
            required
            placeholder="Jobsite, terminal, or street address"
            className={fieldClass}
          />
        </label>
        <label className="text-sm font-semibold text-slate-700">
          Delivery ZIP
          <input name="deliveryZip" placeholder="78520" className={fieldClass} />
        </label>
        <label className="text-sm font-semibold text-slate-700">
          Target delivery date
          <input
            type="date"
            name="targetDeliveryDate"
            min={today}
            className={fieldClass}
          />
        </label>
        <label className="text-sm font-semibold text-slate-700">
          Company name
          <input name="companyName" required className={fieldClass} />
        </label>
        <label className="text-sm font-semibold text-slate-700">
          Contact name
          <input name="contactName" required className={fieldClass} />
        </label>
        <label className="text-sm font-semibold text-slate-700">
          Phone
          <input name="phone" required inputMode="tel" className={fieldClass} />
        </label>
        <label className="text-sm font-semibold text-slate-700 md:col-span-2">
          Email
          <input name="email" type="email" required className={fieldClass} />
        </label>
        <label className="text-sm font-semibold text-slate-700 md:col-span-2">
          Project notes
          <textarea
            name="projectNotes"
            rows={compact ? 3 : 4}
            placeholder="Load weight, mast height, indoor/outdoor, gate instructions, attachments"
            className={fieldClass}
          />
        </label>
        <div className="hidden">
          <label>
            Company website
            <input name="companyWebsite" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
      </div>
      {message ? (
        <p
          ref={messageRef}
          className={`mt-4 rounded px-3 py-2 text-sm ${
            status === "success"
              ? "bg-emerald-50 text-emerald-800"
              : "bg-red-50 text-red-700"
          }`}
          role="status"
        >
          {message}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn-amber mt-4 w-full disabled:opacity-70"
      >
        {status === "submitting" ? "Sending request..." : "Submit quote request"}
      </button>
    </form>
  );
}
