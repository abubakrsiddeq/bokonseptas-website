import { ChevronDown } from "@/components/icons";

// Questions and answers at the end of a page. The same items go into FAQPage structured data.
export function Faq({ items }: { items: { q: string; html: string }[] }) {
  return (
    <section className="mt-16" aria-labelledby="faq-title">
      <span className="kicker">FAQ</span>
      <h2 id="faq-title" className="mt-2 font-editorial text-[1.9rem] leading-tight font-semibold text-nordic-deep">
        Ofte stilte spørsmål
      </h2>
      <div className="mt-6 space-y-3">
        {items.map((f) => (
          <details
            key={f.q}
            className="group rounded-2xl border border-nordic-border bg-white px-5 py-4 transition-colors open:border-nordic-teal/40 md:px-6"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-nordic-deep [&::-webkit-details-marker]:hidden">
              {f.q}
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-50 text-nordic-teal">
                <ChevronDown size={18} className="transition-transform duration-300 group-open:rotate-180" />
              </span>
            </summary>
            <p className="prose-bk mt-3 !text-[16px]" dangerouslySetInnerHTML={{ __html: f.html }} />
          </details>
        ))}
      </div>
    </section>
  );
}
