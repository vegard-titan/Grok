"use client";

import { FormEvent, useEffect, useState } from "react";
import { LEAD_STATUSES, type LeadRecord, type LeadStatus } from "@/lib/leads";

function formatDay(value: string | null) {
  if (!value) return "date n/a";
  return value.slice(0, 10);
}

function formatStamp(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString();
}

export function AdminLeads({ configured }: { configured: boolean }) {
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadLeads() {
    const response = await fetch("/api/admin/leads");
    const data = (await response.json()) as {
      ok?: boolean;
      leads?: LeadRecord[];
      error?: string;
    };
    if (!response.ok || !data.ok) {
      setAuthed(false);
      setLoading(false);
      if (response.status !== 401) setError(data.error || "Unable to load leads.");
      return;
    }
    setAuthed(true);
    setLeads(data.leads ?? []);
    setLoading(false);
  }

  useEffect(() => {
    if (!configured) return;
    let cancelled = false;

    fetch("/api/admin/leads")
      .then(async (response) => {
        const data = (await response.json()) as {
          ok?: boolean;
          leads?: LeadRecord[];
          error?: string;
        };
        if (cancelled) return;
        if (response.status === 401) {
          setAuthed(false);
          return;
        }
        if (!response.ok || !data.ok) {
          setAuthed(false);
          setError(data.error || "Unable to load leads.");
          return;
        }
        setAuthed(true);
        setLeads(data.leads ?? []);
      })
      .catch(() => {
        if (!cancelled) setError("Unable to load leads.");
      });

    return () => {
      cancelled = true;
    };
  }, [configured]);

  async function onLogin(event: FormEvent) {
    event.preventDefault();
    setError("");
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = (await response.json()) as { ok?: boolean; error?: string };
    if (!response.ok || !data.ok) {
      setError(data.error || "Login failed.");
      return;
    }
    setPassword("");
    await loadLeads();
  }

  async function updateStatus(id: string, status: LeadStatus) {
    const response = await fetch("/api/admin/leads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (response.ok) await loadLeads();
  }

  if (!configured) {
    return (
      <div className="card p-6">
        <h1 className="font-display text-3xl font-bold">Lead dashboard setup</h1>
        <p className="mt-3 leading-7 text-slate-600">
          Set the <code>ADMIN_PASSWORD</code> environment variable, then reload this page.
          Until that value is present, lead records stay locked. On Grok Build Apps, add
          the secret in the app&apos;s Secrets section.
        </p>
      </div>
    );
  }

  if (!authed) {
    return (
      <form onSubmit={onLogin} className="card mx-auto max-w-md p-6">
        <h1 className="font-display text-3xl font-bold">Admin sign-in</h1>
        <p className="mt-2 text-sm text-slate-600">
          Enter the <code>ADMIN_PASSWORD</code> configured for this site.
        </p>
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="mt-4 w-full rounded border border-slate-300 px-3 py-2"
          required
        />
        <button className="btn-amber mt-4 w-full" type="submit">
          Open leads
        </button>
        {error ? <p className="mt-3 text-sm text-red-700">{error}</p> : null}
      </form>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-4xl font-bold">Incoming leads</h1>
          <p className="text-slate-600">{leads.length} saved requests</p>
        </div>
        <a className="btn-amber" href="/api/admin/leads/export">
          Export CSV
        </a>
      </div>
      {loading ? <p className="mt-4">Loading leads...</p> : null}
      {error ? <p className="mt-4 text-red-700">{error}</p> : null}
      <div className="mt-6 space-y-4">
        {leads.map((lead) => (
          <article key={lead.id} className="card p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-semibold">
                  {lead.company_name} · {lead.contact_name}
                </p>
                <p className="text-sm text-slate-600">
                  {lead.phone} · {lead.email}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {formatStamp(lead.created_at)} · {lead.source_page || "unknown source"}
                </p>
              </div>
              <select
                value={lead.status}
                onChange={(event) =>
                  updateStatus(lead.id, event.target.value as LeadStatus)
                }
                className="rounded border border-slate-300 px-2 py-1 text-sm"
              >
                {LEAD_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
            <dl className="mt-3 grid gap-2 text-sm md:grid-cols-2">
              <div>
                <dt className="font-semibold">Equipment</dt>
                <dd>
                  {lead.equipment_type} · {lead.required_capacity || "capacity n/a"} ·{" "}
                  {lead.fuel_preference || "fuel n/a"}
                </dd>
              </div>
              <div>
                <dt className="font-semibold">Rental</dt>
                <dd>
                  {lead.rental_duration} · {lead.delivery_location}{" "}
                  {lead.delivery_zip ? `(${lead.delivery_zip})` : ""} ·{" "}
                  {formatDay(lead.target_delivery_date)}
                </dd>
              </div>
            </dl>
            {lead.project_notes ? (
              <p className="mt-3 text-sm leading-6 text-slate-600">{lead.project_notes}</p>
            ) : null}
          </article>
        ))}
        {leads.length === 0 && !loading ? (
          <p className="text-slate-600">No leads have been submitted yet.</p>
        ) : null}
      </div>
    </div>
  );
}
