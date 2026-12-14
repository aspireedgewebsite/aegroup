/**
 * Helpers for the site's animations. They use browser features only (IntersectionObserver and element.animate).
 * Pages are complete and visible without any of this: start positions are applied after loading, and only to
 * things that are still below the screen.
 */
import { useEffect, useLayoutEffect } from "react";

export const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/** useLayoutEffect warns while pages are built on the server. */
export const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const matches = (query: string) => typeof window !== "undefined" && window.matchMedia(query).matches;
export const motionOff = () => matches("(prefers-reduced-motion: reduce)");
export const isPhone = () => matches("(max-width: 767px)");

/** Runs the task once the page has loaded and the browser is free. Returns a function that cancels it. */
export const whenIdle = (task: () => void) => {
  let cancelled = false;
  const run = () => !cancelled && task();
  const schedule = () => ("requestIdleCallback" in window ? window.requestIdleCallback(run, { timeout: 2000 }) : setTimeout(run, 200));
  if (document.readyState === "complete") schedule();
  else window.addEventListener("load", schedule, { once: true });
  return () => {
    cancelled = true;
    window.removeEventListener("load", schedule);
  };
};

const REVEAL = "h2, h3, p, .reveal, .card-elevated, details, dl, table, form, address";

/** Headings, text and cards below the screen fade in and rise once, when they are scrolled to. */
export const startReveal = (main: HTMLElement) => {
  if (motionOff()) return () => undefined;
  const found = new Set<HTMLElement>();
  main.querySelectorAll<HTMLElement>(REVEAL).forEach((el) => {
    if (el.closest("[data-no-reveal]")) return;
    // A slider moves as one block
    found.add(el.closest<HTMLElement>("[data-reveal-block]") ?? el);
  });
  const hasAnimatedParent = (el: HTMLElement) => {
    for (let p = el.parentElement; p && p !== main; p = p.parentElement) if (found.has(p)) return true;
    return false;
  };
  const below = [...found].filter((el) => !hasAnimatedParent(el) && el.getBoundingClientRect().top > window.innerHeight);
  below.forEach((el) => el.classList.add("motion-wait"));

  const phone = isPhone();
  const observer = new IntersectionObserver(
    (entries) => {
      const order = new Map<Element | null, number>();
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        target.classList.remove("motion-wait");
        const n = order.get(target.parentElement) ?? 0;
        order.set(target.parentElement, n + 1);
        target.animate(
          [{ opacity: 0, transform: `translateY(${phone ? 12 : 20}px)` }, { opacity: 1, transform: "none" }],
          { duration: phone ? 350 : 550, delay: Math.min(n, 8) * (phone ? 50 : 80), easing: EASE, fill: "backwards" },
        );
      }
    },
    { rootMargin: "0px 0px -6% 0px" },
  );
  below.forEach((el) => observer.observe(el));
  return () => {
    observer.disconnect();
    below.forEach((el) => el.classList.remove("motion-wait"));
  };
};

/** Pictures that are still downloading fade in when they are ready. */
export const fadeInImages = (main: HTMLElement) => {
  if (motionOff()) return;
  main.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((img) => {
    if (img.complete) return;
    const show = () => img.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, easing: "ease-out" });
    img.addEventListener("load", show, { once: true });
  });
};
