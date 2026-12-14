/** The moving showcase panels: the list beside a burst of rays, and the industry photos with software cards. */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Pause, Play } from "lucide-react";
import { IndustryPhoto } from "@/components/IndustryParts";
import SectionHeading from "@/components/SectionHeading";
import { industries, whyAspireedge, type Industry } from "@/data/industries";
import { motionOff } from "@/lib/motion";

/** Moves to the next item every few seconds while the panel is on screen. Stops for good when the visitor picks one. */
const useCycle = (count: number, seconds: number) => {
  const box = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (motionOff()) return;
    setPlaying(true);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.3 });
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !visible) return;
    const timer = setTimeout(() => setActive((active + 1) % count), seconds * 1000);
    return () => clearTimeout(timer);
  }, [active, playing, visible, count, seconds]);

  const pick = (i: number) => {
    setActive(i);
    setPlaying(false);
  };
  return { box, active, visible, playing, setPlaying, pick };
};

const PlayButton = ({ playing, onClick }: { playing: boolean; onClick: () => void }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={playing ? "Stop moving to the next item" : "Move to the next item automatically"}
    className="w-12 h-12 rounded-full border border-current inline-flex items-center justify-center opacity-70 hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent motion-reduce:hidden"
  >
    {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
  </button>
);

const RAYS = 33;
/** How far the rays open and where they point, for each item in the list. */
const bursts = [[3.6, 0], [1.1, -14], [5.2, 10], [2.3, 24]];

/** "Why Aspireedge" on a dark panel: the items light up in turn and the rays change shape with them. */
export const WhyPanel = () => {
  const { box, active, visible, playing, setPlaying, pick } = useCycle(whyAspireedge.length, 3.5);
  const [open, turn] = bursts[active % bursts.length];
  return (
    <section className="sheet section-padding hero-gradient text-primary-foreground overflow-hidden">
      <div ref={box} className="container mx-auto px-0">
        <SectionHeading title="Why Aspireedge" onDark />
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <ul className="divide-y divide-white/15">
            {whyAspireedge.map(([title, text], i) => (
              <li key={title} className={`relative py-5 pl-6 transition-opacity duration-500 ${i === active ? "opacity-100" : "opacity-70"}`}>
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-5 bottom-5 w-1 rounded-full bg-accent origin-top transition-transform duration-500 motion-reduce:transition-none ${i === active ? "" : "scale-y-0"}`}
                />
                <h3 className="font-heading text-xl md:text-2xl font-semibold">
                  <button
                    type="button"
                    onClick={() => pick(i)}
                    aria-pressed={i === active}
                    className="text-left rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {title}
                  </button>
                </h3>
                <p className="mt-2 text-primary-foreground/85 leading-relaxed">{text}</p>
              </li>
            ))}
          </ul>
          <div data-no-reveal className="relative flex items-center justify-center">
            <svg viewBox="0 0 520 420" className="w-full max-w-xl h-auto overflow-visible" aria-hidden="true">
              <defs>
                <radialGradient id="burst-light">
                  <stop offset="0" stopColor="#fff" />
                  <stop offset="0.25" stopColor="hsl(var(--accent))" stopOpacity="0.7" />
                  <stop offset="1" stopColor="hsl(var(--accent))" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="burst-ray" gradientUnits="userSpaceOnUse" x1="390" y1="0" x2="130" y2="0">
                  <stop offset="0" stopColor="#fff" />
                  <stop offset="1" stopColor="hsl(var(--accent))" stopOpacity="0.05" />
                </linearGradient>
              </defs>
              {Array.from({ length: RAYS }, (_, i) => (
                <line
                  key={i}
                  x1="390"
                  y1="210"
                  x2="130"
                  y2="210"
                  stroke="url(#burst-ray)"
                  className="transition-transform duration-1000 ease-out motion-reduce:transition-none"
                  style={{
                    transformOrigin: "390px 210px",
                    transform: `rotate(${((i - (RAYS - 1) / 2) * open + turn).toFixed(1)}deg)`,
                    transitionDelay: `${Math.abs(i - 16) * 12}ms`,
                  }}
                />
              ))}
              <line x1="40" y1="210" x2="390" y2="210" stroke="#fff" strokeWidth="1.5" />
              <circle cx="40" cy="210" r="6" fill="#fff" />
              <circle cx="390" cy="210" r="62" fill="url(#burst-light)" className={visible ? "burst-light" : ""} />
            </svg>
            <div className="absolute left-0 bottom-0">
              <PlayButton playing={playing} onClick={() => setPlaying(!playing)} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/** A drawing of a software window, for decoration only. It names products from the industry's own list. */
const SoftwareCard = ({ industry, moving }: { industry: Industry; moving: boolean }) => (
  <div aria-hidden="true" className={`${moving ? "software-card" : ""} rounded-2xl bg-deep text-white border border-white/10 shadow-2xl p-4 select-none`}>
    <div className="flex items-center gap-2 pb-3 mb-2 border-b border-white/10">
      <span className="w-8 h-8 rounded-lg brand-gradient flex items-center justify-center shrink-0">
        <industry.icon size={16} />
      </span>
      <span className="font-heading font-semibold text-sm truncate">{industry.name}</span>
      <span className="ml-auto flex gap-1">
        {[0, 1, 2].map((i) => (
          <i key={i} className="w-1.5 h-1.5 rounded-full bg-white/30" />
        ))}
      </span>
    </div>
    {industry.products.slice(0, 3).map(([title], i) => (
      <div key={title} className="flex items-center gap-3 py-1.5">
        <i className="w-2 h-2 rounded-full bg-accent shrink-0" />
        <span className="flex-1 min-w-0">
          <span className="block text-xs sm:text-sm truncate">{title}</span>
          <span className="block h-1.5 mt-1.5 rounded-full bg-white/10 overflow-hidden">
            <i className="software-bar block h-full rounded-full brand-gradient" style={{ width: `${[78, 54, 66][i]}%`, animationDelay: `${i * 0.15}s` }} />
          </span>
        </span>
      </div>
    ))}
    <div className="hidden sm:flex items-end gap-1.5 h-12 mt-3">
      {[40, 62, 48, 80, 58, 92, 72].map((h, i) => (
        <i key={i} className="software-column flex-1 rounded-t brand-gradient" style={{ height: `${h}%`, animationDelay: `${0.3 + i * 0.06}s` }} />
      ))}
    </div>
  </div>
);

/** Photo with the software card floating over its corner. The card drifts a little while scrolling. */
export const PhotoWithSoftware = ({ industry, moving = true, children }: { industry: Industry; moving?: boolean; children: ReactNode }) => (
  <div data-no-reveal className="relative pb-16 sm:pb-12 pr-4 sm:pr-8">
    <div className="grid rounded-3xl overflow-hidden shadow-lg aspect-[8/5] bg-muted">{children}</div>
    {/* A new key starts the card's own animation again */}
    <div className="drift absolute right-0 bottom-0 w-48 sm:w-64">
      <SoftwareCard key={industry.slug} industry={industry} moving={moving} />
    </div>
  </div>
);

/** Homepage: the industries light up one after another, and the photo and software card change with them. */
export const IndustryShowcase = () => {
  const { box, active, visible, playing, setPlaying, pick } = useCycle(industries.length, 3);
  const [loaded, setLoaded] = useState(1);
  useEffect(() => {
    if (playing || active) setLoaded((n) => Math.max(n, active + 2));
  }, [active, playing]);
  return (
    <section className="sheet section-padding bg-background">
      <div ref={box} className="container mx-auto px-0">
        <SectionHeading title="Software for Your Industry" subtitle="We build software products made for the way your field works." />
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <PhotoWithSoftware industry={industries[active]} moving={visible}>
            {industries.slice(0, loaded).map((i, n) => (
              <div
                key={i.slug}
                aria-hidden={n !== active || undefined}
                className={`[grid-area:1/1] transition-[opacity,transform] duration-700 motion-reduce:transition-none ${n === active ? "" : "opacity-0 scale-105"}`}
              >
                <IndustryPhoto industry={i} />
              </div>
            ))}
          </PhotoWithSoftware>
          <div>
            <ul>
              {industries.map((i, n) => (
                <li key={i.slug} className="border-b border-border last:border-0">
                  <Link
                    to={`/industries/${i.slug}`}
                    onPointerEnter={(e) => e.pointerType === "mouse" && pick(n)}
                    onFocus={() => pick(n)}
                    className={`flex items-center gap-4 min-h-14 font-heading text-lg md:text-xl font-semibold transition-[color,translate] duration-300 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded ${
                      n === active ? "text-primary translate-x-2" : "text-muted-foreground"
                    }`}
                  >
                    <i.icon size={22} aria-hidden="true" className="shrink-0" />
                    {i.name}
                    <ArrowRight size={18} aria-hidden="true" className={`ml-auto mr-3 transition-opacity ${n === active ? "" : "opacity-0"}`} />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-center justify-between gap-4">
              <Link to="/industries" className="text-primary underline underline-offset-4 py-2">See all industries</Link>
              <PlayButton playing={playing} onClick={() => setPlaying(!playing)} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
