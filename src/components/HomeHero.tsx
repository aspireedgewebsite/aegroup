/** The homepage hero. All of its text is in the page's HTML; the motion is added in the browser (see "Home hero" in index.css). */
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar } from "lucide-react";
import { Waves } from "@/components/HeroParts";
import HeroVisual from "@/components/HeroVisual";
import { Button } from "@/components/ui/button";
import { workshop } from "@/data/site-facts";
import { EASE, isPhone, motionOff, useBrowserLayoutEffect } from "@/lib/motion";

const start = Date.parse(workshop.start);
const end = Date.parse(workshop.end);

/** Days, hours and minutes until the workshop. Keeps its size while it waits for the browser's clock. */
const Countdown = () => {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 10_000);
    return () => clearInterval(timer);
  }, []);
  if (now !== null && now >= start)
    return <p className="font-semibold text-center md:text-left">{now < end ? "Live now" : "This workshop has finished"}</p>;
  const left = now === null ? null : Math.ceil((start - now) / 60_000);
  const parts: [string, number | null][] = [
    ["days", left && Math.floor(left / 1440)], ["hours", left && Math.floor(left / 60) % 24], ["mins", left && left % 60],
  ];
  return (
    <div role="timer" aria-label="Time left until the workshop starts" className="flex items-start gap-2 text-center">
      {parts.map(([label, value], i) => (
        <div key={label} className="flex gap-2">
          {i > 0 && <span aria-hidden="true" className="font-heading text-2xl font-bold opacity-60">:</span>}
          <div className="w-11">
            <div className="font-heading text-2xl font-bold tabular-nums leading-8">{value === null ? "--" : String(value).padStart(2, "0")}</div>
            <div className="text-sm text-primary-foreground/85">{label}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

/** One bar that slides from word to word. It lies below the letters' tails and is as wide as the whole word. */
const useSlidingLine = () => {
  const title = useRef<HTMLHeadingElement>(null);
  const line = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const bar = line.current!;
    const words = [...title.current!.querySelectorAll<HTMLElement>("[data-word]")];
    let active = 0;
    const place = () => {
      const box = title.current!.getBoundingClientRect();
      const word = words[active].getBoundingClientRect();
      bar.style.transform = `translate(${word.left - box.left}px, ${word.bottom - box.top - 2}px) scaleX(${word.width / 100})`;
    };
    // Wait until the opening animation has put the words in their place
    const show = setTimeout(() => {
      place();
      bar.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
      bar.style.opacity = "1";
    }, motionOff() ? 0 : 1100);
    const timer = motionOff() ? undefined : setInterval(() => {
      // Phones: wait for the first touch, as the waves do
      if (isPhone() && !document.documentElement.classList.contains("touched")) return;
      if (document.hidden || window.scrollY > window.innerHeight) return;
      active = (active + 1) % words.length;
      place();
    }, 2400);
    const size = new ResizeObserver(place);
    size.observe(title.current!);
    return () => {
      clearTimeout(show);
      clearInterval(timer);
      size.disconnect();
    };
  }, []);
  return { title, line };
};

/** The heading's lines slide up from behind an edge, then the rest rises. Nothing moves if the visitor has already started to read. */
const useEntrance = () => {
  const hero = useRef<HTMLElement>(null);
  useBrowserLayoutEffect(() => {
    const firstPage = !document.documentElement.classList.contains("js-motion");
    if (motionOff() || window.scrollY > 100 || (firstPage && performance.now() > 3000)) return;
    const phone = isPhone();
    const lines = hero.current!.querySelectorAll<HTMLElement>("[data-line]");
    lines.forEach((el, i) =>
      el.animate([{ transform: `translateY(${phone ? "30%" : "110%"})` }, { transform: "none" }], {
        duration: phone ? 350 : 450, delay: i * (phone ? 50 : 90), easing: EASE, fill: "backwards",
      }),
    );
    if (phone) return;
    hero.current!.querySelectorAll<HTMLElement>("[data-step]").forEach((el, i) =>
      el.animate([{ opacity: 0, transform: "translateY(18px)" }, { opacity: 1, transform: "none" }], {
        duration: 350, delay: 400 + i * 80, easing: EASE, fill: "backwards",
      }),
    );
  }, []);
  return hero;
};

/** Layers marked data-depth="px" follow the mouse a little. Not for touch screens. */
const useParallax = (hero: React.RefObject<HTMLElement>) => {
  useEffect(() => {
    if (motionOff() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const box = hero.current!;
    const layers = [...box.querySelectorAll<HTMLElement>("[data-depth]")].map((el) => ({ el, depth: Number(el.dataset.depth) }));
    const at = { x: 0, y: 0 };
    const to = { x: 0, y: 0 };
    let frame = 0;
    const tick = () => {
      at.x += (to.x - at.x) * 0.08;
      at.y += (to.y - at.y) * 0.08;
      for (const { el, depth } of layers) el.style.transform = `translate3d(${(at.x * depth).toFixed(2)}px, ${(at.y * depth).toFixed(2)}px, 0)`;
      frame = Math.abs(to.x - at.x) + Math.abs(to.y - at.y) > 0.002 ? requestAnimationFrame(tick) : 0;
    };
    const go = (x: number, y: number) => {
      to.x = x;
      to.y = y;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => go((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
    const onLeave = () => go(0, 0);
    box.addEventListener("pointermove", onMove, { passive: true });
    box.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      box.removeEventListener("pointermove", onMove);
      box.removeEventListener("pointerleave", onLeave);
    };
  }, [hero]);
};

const ScrollHint = () => {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const onScroll = () => setHidden(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div
      aria-hidden="true"
      className={`hidden md:flex absolute inset-x-0 bottom-14 z-10 justify-center pointer-events-none transition-opacity duration-300 ${hidden ? "opacity-0" : "opacity-80"}`}
    >
      <span className="w-6 h-10 rounded-full border-2 border-white/80 flex justify-center pt-2">
        <span className="scroll-wheel w-1 h-2 rounded-full bg-accent" />
      </span>
    </div>
  );
};

const lineText = "hero-line text-3xl md:text-5xl lg:text-4xl xl:text-5xl xl:leading-tight";
/** The edge that the lines slide up from. The padding keeps the tails of letters such as g and y whole. */
const edge = "block overflow-hidden pb-[0.2em] -mb-[0.2em]";

const HomeHero = () => {
  const hero = useEntrance();
  const { title, line } = useSlidingLine();
  useParallax(hero);

  return (
    <section
      ref={hero}
      className="home-hero page-top hero-gradient min-h-svh flex flex-col justify-center relative overflow-hidden pt-24 pb-20 md:pt-[5.25rem] md:pb-28"
    >
      <div className="absolute inset-0 opacity-10" aria-hidden="true">
        <div className="absolute -top-4 -left-14 w-[30rem] h-[30rem] soft-glow text-secondary" />
        <div className="absolute -bottom-4 -right-14 w-[36rem] h-[36rem] soft-glow text-accent" />
      </div>
      {/* Larger than the hero, so that its edges stay hidden while it follows the mouse */}
      <div data-depth="-12" className="hero-light absolute -inset-4">
        <Waves />
      </div>
      <div className="container mx-auto px-4 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h1 ref={title} className="relative font-heading font-bold text-primary-foreground leading-tight mb-6">
            <span className={edge}>
              <span data-line className="hero-name block text-5xl md:text-7xl">Aspireedge</span>
            </span>{" "}
            <span className={`${edge} mt-2`}>
              <span data-line className={`block ${lineText}`}>
                <span data-word>Technology</span>, <span data-word>Learning</span>
              </span>
            </span>{" "}
            <span className={`${edge} mt-1`}>
              <span data-line className={`block ${lineText}`}>
                &amp; <span data-word>Marketing</span>
              </span>
            </span>{" "}
            <span className={`${edge} mt-3`}>
              <span data-line className={`block ${lineText}`}>
                <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">Under One Group</span>
              </span>
            </span>
            <span ref={line} aria-hidden="true" className="sliding-line" />
          </h1>
          <p data-step className="text-primary-foreground/85 text-xl mb-8 leading-relaxed">
            AI, software and web services for businesses, and practical courses and internships for students and professionals.
          </p>
          <div data-step className="flex flex-wrap gap-4">
            <Button asChild variant="hero" size="lg">
              <Link to="/services">
                See our services <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="hero-outline" size="lg" className="border-primary-foreground/30 hover:bg-primary-foreground/10">
              <Link to="/courses">Explore courses</Link>
            </Button>
          </div>
        </div>
        <div className="hero-visual"><HeroVisual /></div>
      </div>

      {/* Workshop, on a glass strip over the waves */}
      <div data-step className="container mx-auto px-4 relative z-10 mt-10 lg:mt-6">
        <div className="relative rounded-2xl border border-white/20 bg-white/10 lg:backdrop-blur-md text-primary-foreground px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left">
          <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none" aria-hidden="true">
            <div className="shimmer" />
          </div>
          <div className="relative md:flex-1">
            <h2 className="font-heading text-xl md:text-2xl font-bold mb-1">
              <span aria-hidden="true" className="live-dot" />
              Live workshop: {workshop.title}
            </h2>
            <p className="flex items-center justify-center md:justify-start gap-2 text-primary-foreground/90">
              <Calendar size={18} aria-hidden="true" className="shrink-0" />
              {workshop.dateText}, {workshop.timeText}. Only ₹{workshop.price}.
            </p>
          </div>
          <div className="relative"><Countdown /></div>
          <Button asChild variant="accent" size="lg" className="btn-glow shrink-0">
            <Link to={workshop.path}>See the workshop</Link>
          </Button>
        </div>
      </div>
      <ScrollHint />
    </section>
  );
};

export default HomeHero;
