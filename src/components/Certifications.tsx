/** Certification badges: the moving rows on the homepage, and the window that explains a badge when it is pressed. */
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck, Pause, Play, X } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { certificationGroups, type Certification } from "@/data/certifications";
import { isPhone, motionOff, whenIdle } from "@/lib/motion";

/**
 * True soon after the page has loaded. The logos (about 170 KB together) are then downloaded ahead of time, so they are
 * already there when the visitor scrolls to them. Phones wait for the first scroll or touch, to load the page itself first.
 */
export const useLogosEarly = () => {
  const [early, setEarly] = useState(false);
  useEffect(() => {
    const go = () => setEarly(true);
    if (!isPhone()) return whenIdle(go);
    const events = ["touchstart", "scroll"] as const;
    events.forEach((e) => window.addEventListener(e, go, { passive: true, once: true }));
    return () => events.forEach((e) => window.removeEventListener(e, go));
  }, []);
  return early;
};

/** The official logo on a white tile when there is one, otherwise a round seal with the short name. */
export const Seal = ({ item, large, early }: { item: Certification; large?: boolean; early?: boolean }) => {
  const size = large ? "w-24 h-24" : "w-16 h-16";
  if (item.logo)
    return (
      <span className={`${large ? "w-36 h-24 p-2" : "w-24 h-16 p-1.5"} shrink-0 rounded-xl bg-white border border-border flex items-center justify-center`}>
        <img src={item.logo} alt="" width={256} height={160} loading={large || early ? "eager" : "lazy"} className="w-full h-full object-contain" />
      </span>
    );
  // Long names get smaller letters so that they stay inside the ring
  const letters = item.mark.length;
  const text = large
    ? letters > 6 ? "text-sm" : letters > 4 ? "text-lg" : "text-2xl"
    : letters > 6 ? "text-[0.6rem]" : letters > 4 ? "text-xs" : "text-base";
  return (
    <span aria-hidden="true" className={`${size} relative shrink-0 rounded-full brand-gradient p-[3px] shadow-md`}>
      <span className="w-full h-full rounded-full bg-white p-[3px] flex">
        <span className={`flex-1 rounded-full border border-dashed border-primary/50 flex items-center justify-center font-heading font-bold text-primary ${text}`}>
          {item.mark}
        </span>
      </span>
    </span>
  );
};

/** Opens when `item` is set. Esc, the cross and a press outside close it, and focus goes back to the badge. */
export const CertificationWindow = ({ item, onClose }: { item: Certification | null; onClose: () => void }) => {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (item) ref.current!.showModal();
  }, [item]);
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      aria-labelledby="certification-name"
      className="certification-window m-auto w-[calc(100%-2rem)] max-w-lg rounded-3xl p-0 bg-card text-foreground shadow-2xl"
    >
      {item && (
        <div className="relative p-6 sm:p-8">
          <button
            type="button"
            aria-label="Close"
            onClick={() => ref.current!.close()}
            className="absolute right-3 top-3 w-12 h-12 rounded-full flex items-center justify-center hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <X size={22} aria-hidden="true" />
          </button>
          <div className="flex flex-col items-start sm:flex-row sm:items-center gap-4 pr-10 mb-6">
            <Seal item={item} large />
            <h2 id="certification-name" className="font-heading text-2xl font-bold">{item.name}</h2>
          </div>
          <h3 className="font-heading font-semibold text-lg mb-1">Why it is needed</h3>
          <p className="text-muted-foreground leading-relaxed mb-5">{item.why}</p>
          <h3 className="font-heading font-semibold text-lg mb-1">What we can do with it</h3>
          <p className="text-muted-foreground leading-relaxed">{item.use}</p>
          {item.number && <p className="mt-5 font-medium">Number: {item.number}</p>}
          <Button asChild className="mt-6">
            <Link to="/contact" onClick={() => ref.current!.close()}>
              Ask us about this <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      )}
    </dialog>
  );
};

const group = (slug: string) => certificationGroups.find((g) => g.slug === slug)!.items;
const rows = [
  [...group("quality"), ...group("company")],
  [...group("learning"), ...group("trademarks")],
  [...group("supply"), ...group("odisha")],
];

/** Homepage: three rows of badges that move from right to left. */
export const CertificationStrip = () => {
  const box = useRef<HTMLDivElement>(null);
  const [picked, setPicked] = useState<Certification | null>(null);
  const [moving, setMoving] = useState(false);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(true);
  const early = useLogosEarly();

  useEffect(() => {
    if (motionOff()) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setMoving(true);
      setVisible(entry.isIntersecting);
    }, { rootMargin: "100px 0px" });
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, []);

  const list = (items: Certification[], copy: boolean) => (
    <ul aria-hidden={copy || undefined} className="flex shrink-0 gap-4 pr-4">
      {items.map((item) => (
        <li key={item.name}>
          <button
            type="button"
            tabIndex={copy ? -1 : undefined}
            aria-haspopup="dialog"
            onClick={() => setPicked(item)}
            className="group h-24 pl-4 pr-6 flex items-center gap-4 rounded-2xl border border-border bg-card text-left transition-colors hover:border-primary hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
          >
            <Seal item={item} early={early} />
            <span className="font-heading font-semibold max-w-40 leading-snug group-hover:text-primary">{item.name}</span>
          </button>
        </li>
      ))}
    </ul>
  );

  return (
    <section className="sheet bg-background pt-20 pb-28">
      <div className="px-4">
        <SectionHeading title="Certifications and Registrations" subtitle="Press a badge to see why it is needed and what we can do with it." />
      </div>
      {/* Not drawn until it is near the screen. The fixed height (three rows) keeps the page from moving. */}
      <div ref={box} data-no-reveal className="space-y-4 h-80 [content-visibility:auto]">
        {rows.map((items, i) => (
          <div key={i} className={`${moving ? "overflow-hidden" : "overflow-x-auto no-scrollbar"} marquee-fade`}>
            <div
              className={moving ? "flex w-max marquee" : "flex"}
              style={moving ? { animationDuration: `${items.length * (4 + i * 0.6)}s`, animationPlayState: visible && playing && !picked ? undefined : "paused" } : undefined}
            >
              {list(items, false)}
              {moving && list(items, true)}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-10 px-4 flex justify-center items-center gap-4">
        <Button asChild size="lg">
          <Link to="/certifications">
            See the full list <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="rounded-full shrink-0 motion-reduce:hidden"
          aria-label={playing ? "Stop the moving badges" : "Move the badges"}
          onClick={() => setPlaying(!playing)}
        >
          {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
        </Button>
      </div>
      <CertificationWindow item={picked} onClose={() => setPicked(null)} />
    </section>
  );
};

/** One card on the certifications page. */
export const CertificationCard = ({ item, early, onOpen }: { item: Certification; early: boolean; onOpen: () => void }) => (
  <div className="reveal h-full">
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={onOpen}
      className="group w-full h-full text-left bg-card rounded-2xl p-5 card-elevated flex flex-col gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <Seal item={item} early={early} />
      <span className="flex-1 w-full">
        <span className="flex items-start gap-2 font-heading font-semibold text-lg leading-snug group-hover:text-primary">
          <span className="flex-1">{item.name}</span>
          <BadgeCheck size={20} aria-hidden="true" className="text-primary shrink-0 mt-0.5" />
        </span>
        <span className="block mt-1 text-muted-foreground">{item.why}</span>
        <span className="mt-3 inline-flex items-center gap-1 font-medium text-primary">
          What we can do with it <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
        </span>
      </span>
    </button>
  </div>
);
