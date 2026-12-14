import type { MouseEvent } from "react";
import { ChevronDown } from "lucide-react";
import type { Faq } from "@/data/faqs";
import { EASE, isPhone, motionOff } from "@/lib/motion";

/** Opens and closes an answer smoothly. Without JavaScript, or with reduced motion, the browser does it at once. */
const toggle = (e: MouseEvent<HTMLElement>) => {
  if (motionOff()) return;
  e.preventDefault();
  const summary = e.currentTarget;
  const box = summary.parentElement as HTMLDetailsElement;
  const running = box.getAnimations().length > 0;
  const closing = running ? !box.dataset.closing : box.open;
  const from = box.offsetHeight;
  box.getAnimations().forEach((a) => a.cancel());
  box.open = true;
  const border = box.offsetHeight - box.clientHeight;
  const to = closing ? summary.offsetHeight + border : box.offsetHeight;
  if (closing) box.dataset.closing = "1";
  else delete box.dataset.closing;
  box.style.overflow = "hidden";
  const options = { duration: isPhone() ? 200 : 280, easing: EASE };
  (summary.nextElementSibling as HTMLElement).animate(
    closing ? [{ opacity: 1 }, { opacity: 0 }] : [{ opacity: 0, transform: "translateY(-6px)" }, { opacity: 1, transform: "none" }],
    options,
  );
  box.animate([{ height: `${from}px` }, { height: `${to}px` }], options).onfinish = () => {
    box.style.overflow = "";
    if (closing) box.open = false;
    delete box.dataset.closing;
  };
};

/**
 * Questions that open on click. Built on <details>, so every answer is in the page's HTML and works without JavaScript.
 * The same list must be given to the page's "faqs" in src/data/seo.ts.
 */
const FaqList = ({ faqs, open = false }: { faqs: Faq[]; open?: boolean }) => (
  <div className="space-y-4">
    {faqs.map((f, i) => (
      <details key={f.q} open={open || i === 0} className="group rounded-xl border border-border bg-card">
        <summary onClick={toggle} className="flex items-center justify-between gap-4 cursor-pointer list-none p-5 min-h-12 [&::-webkit-details-marker]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl">
          <h3 className="font-heading font-semibold text-lg">{f.q}</h3>
          <ChevronDown size={20} aria-hidden="true" className="shrink-0 text-primary transition-transform duration-300 group-open:rotate-180 group-data-[closing]:rotate-0 motion-reduce:transition-none" />
        </summary>
        <p className="px-5 pb-5 text-muted-foreground leading-relaxed">{f.a}</p>
      </details>
    ))}
  </div>
);

export default FaqList;
