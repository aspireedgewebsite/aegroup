/** Moving parts used on the homepage only. */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { isPhone, motionOff } from "@/lib/motion";

/** Cards in a row that can be swiped, scrolled or moved with the arrow buttons. `children` sits between the arrows. */
export const CardSlider = ({ label, items, children }: { label: string; items: { key: string; card: ReactNode }[]; children?: ReactNode }) => {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current!;
    const update = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const move = (direction: number) => () => {
    const el = track.current!;
    const step = (el.firstElementChild as HTMLElement).offsetWidth + 24;
    const perView = Math.max(1, Math.round(el.clientWidth / step));
    el.scrollBy({ left: direction * step * perView, behavior: motionOff() ? "auto" : "smooth" });
  };

  return (
    <div role="group" aria-label={label}>
      {/* The extra padding leaves room for the cards' shadows */}
      <ul
        ref={track}
        data-reveal-block
        tabIndex={0}
        aria-label={label}
        className="relative flex gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-4 px-4 scroll-px-4 -my-6 py-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl"
      >
        {items.map((i) => (
          <li
            key={i.key}
            className="snap-start shrink-0 w-[85%] sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)] xl:w-[calc((100%-4.5rem)/4)] [&>*]:h-full"
          >
            {i.card}
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
        <Button type="button" variant="outline" size="icon" className="rounded-full shrink-0" aria-label="Previous cards" disabled={edge.start} onClick={move(-1)}>
          <ChevronLeft aria-hidden="true" />
        </Button>
        <div className="order-last w-full text-center sm:order-none sm:w-auto">{children}</div>
        <Button type="button" variant="outline" size="icon" className="rounded-full shrink-0" aria-label="Next cards" disabled={edge.end} onClick={move(1)}>
          <ChevronRight aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
};

/** Counts up from 0 the first time it is scrolled to. The HTML always contains the real number. */
export const Counter = ({ value }: { value: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (motionOff() || el.getBoundingClientRect().top < window.innerHeight) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const duration = isPhone() ? 700 : 1200;
      const tick = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - start) / duration));
        el.textContent = String(Math.round(value * (1 - (1 - t) ** 3)));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = String(value);
    };
  }, [value]);
  return <span ref={ref} className="tabular-nums">{value}</span>;
};

/** Endless strip. The second copy that makes the loop seamless is added in the browser and hidden from screen readers. */
export const Marquee = ({ items, label }: { items: string[]; label: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [moving, setMoving] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (motionOff()) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setMoving(true);
      setVisible(entry.isIntersecting);
    }, { rootMargin: "100px 0px" });
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  const row = (copy: boolean) => (
    <ul aria-label={copy ? undefined : label} aria-hidden={copy || undefined} className={`flex shrink-0 gap-4 pr-4 motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:shrink`}>
      {items.map((t) => (
        <li key={t} className="px-6 h-12 flex items-center rounded-full border border-border bg-card font-heading font-semibold text-foreground/80 whitespace-nowrap">
          {t}
        </li>
      ))}
    </ul>
  );
  return (
    <div ref={ref} data-no-reveal className={`${moving ? "overflow-hidden" : "overflow-x-auto no-scrollbar"} marquee-fade`}>
      <div className={moving ? "flex w-max marquee" : ""} style={moving ? { animationPlayState: visible ? undefined : "paused" } : undefined}>
        {row(false)}
        {moving && row(true)}
      </div>
    </div>
  );
};
