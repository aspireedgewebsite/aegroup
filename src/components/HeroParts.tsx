/** Motion shared by every dark hero and banner. Both load after the page is ready, so they never delay the text. */
import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { EASE, isPhone, motionOff, revealLetters, whenIdle } from "@/lib/motion";

const WaveCanvas = lazy(() => import("./WaveCanvas"));

/**
 * Flowing light behind the content. Put inside a section with "relative overflow-hidden".
 * On phones it waits for the first touch or scroll: creating it while the page loads took mobile Lighthouse from 100 to 75.
 */
export const Waves = () => {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const show = () => setReady(true);
    if (!isPhone() || document.documentElement.classList.contains("touched")) return whenIdle(show);
    const onTouch = () => {
      document.documentElement.classList.add("touched");
      show();
    };
    const events = ["touchstart", "scroll"] as const;
    events.forEach((e) => window.addEventListener(e, onTouch, { passive: true, once: true }));
    return () => events.forEach((e) => window.removeEventListener(e, onTouch));
  }, []);
  return ready ? (
    <Suspense fallback={null}>
      <WaveCanvas />
    </Suspense>
  ) : null;
};

/**
 * Put inside a hero, next to its content. The H1's letters light up and the rest slides up.
 * On the first page the text is already on screen, so it only brightens (not on phones, where it slowed the page down).
 * On later pages it starts hidden.
 */
export const HeroIntro = () => {
  const marker = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (motionOff()) return;
    const run = (from: number) => {
      const hero = marker.current?.parentElement;
      // Someone who has already scrolled down should not see the text change
      if (!hero || window.scrollY > 100) return;
      const title = hero.querySelector("h1");
      if (title && !(from && isPhone())) revealLetters(title, from);
      hero.querySelectorAll<HTMLElement>("h1 ~ p, h1 ~ div").forEach((el, i) =>
        el.animate([{ transform: `translateY(${isPhone() ? 8 : 18}px)` }, { transform: "none" }], {
          duration: 600, delay: i * 90, easing: EASE, fill: "backwards",
        }),
      );
    };
    if (document.documentElement.classList.contains("js-motion")) run(0);
    else return whenIdle(() => run(0.35));
  }, []);

  return <span ref={marker} hidden />;
};
