import { ChevronDown } from "@/components/icons";

// Questions and answers at the end of a page. The same items go into FAQPage structured data.
export function Faq({ items }: { items: { q: string; html: string }[] }) {
  return (
    <section className="mt-16" aria-labelledby="faq-title">
      <h2 id="faq-title" className="text-[1.65rem] leading-tight font-semibold text-ink">
        Ofte stilte spørsmål
      </h2>
      <div className="mt-6 space-y-3">
        {items.map((f) => (
          <details
            key={f.q}
            className="group rounded-2xl bg-white px-5 py-4 ring-1 ring-ink/[0.08] transition-shadow open:shadow-soft md:px-6"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16.5px] font-semibold text-ink [&::-webkit-details-marker]:hidden">
              {f.q}
              <ChevronDown size={20} className="shrink-0 text-brand-700 transition-transform duration-300 group-open:rotate-180" />
            </summary>
            <p className="prose-bk mt-3 !text-[16px]" dangerouslySetInnerHTML={{ __html: f.html }} />
          </details>
        ))}
      </div>
    </section>
  );
}
