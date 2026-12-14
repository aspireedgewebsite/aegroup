import { ChevronDown } from "lucide-react";
import type { Faq } from "@/data/faqs";

/**
 * Questions that open on click. Built on <details>, so every answer is in the page's HTML and works without JavaScript.
 * The same list must be given to the page's "faqs" in src/data/seo.ts.
 */
const FaqList = ({ faqs, open = false }: { faqs: Faq[]; open?: boolean }) => (
  <div className="space-y-4">
    {faqs.map((f, i) => (
      <details key={f.q} open={open || i === 0} className="group rounded-xl border border-border bg-card">
        <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-5 min-h-12 [&::-webkit-details-marker]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl">
          <h3 className="font-heading font-semibold text-lg">{f.q}</h3>
          <ChevronDown size={20} aria-hidden="true" className="shrink-0 text-primary transition-transform group-open:rotate-180" />
        </summary>
        <p className="px-5 pb-5 text-muted-foreground leading-relaxed">{f.a}</p>
      </details>
    ))}
  </div>
);

export default FaqList;
