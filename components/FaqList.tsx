import type { Faq } from "@/lib/content/types";

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="space-y-3">
      {faqs.map((faq) => (
        <details key={faq.question} className="card p-4">
          <summary className="cursor-pointer font-semibold text-slate-900">
            {faq.question}
          </summary>
          <p className="mt-3 text-slate-600 leading-7">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
