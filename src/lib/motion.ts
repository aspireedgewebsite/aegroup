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

/**
 * Letters light up in a random order. `from` is how visible they are at the start.
 * The text is cut into letters only while it moves, and then the original text is put back.
 */
export const revealLetters = (el: HTMLElement, from = 0) => {
  const texts: Text[] = [];
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) if (walker.currentNode.textContent?.trim()) texts.push(walker.currentNode as Text);
  const count = texts.reduce((n, t) => n + t.data.length, 0);
  if (!count || count > 120) return;
  const spread = Math.min(700, count * 26);
  const named = el.hasAttribute("aria-label");
  if (!named) el.setAttribute("aria-label", el.textContent!.replace(/\s+/g, " ").trim());
  let place = 0;
  const pieces = texts.map((text) => {
    const letters = [...text.data].map((char) => {
      place++;
      if (!char.trim()) return document.createTextNode(char);
      const span = document.createElement("span");
      span.textContent = char;
      span.animate([{ opacity: from }, { opacity: 1 }], {
        duration: 380, easing: "ease-out", fill: "backwards",
        delay: (place / count) * spread * 0.5 + Math.random() * spread * 0.5,
      });
      return span;
    });
    text.replaceWith(...letters);
    return { text, letters };
  });
  setTimeout(() => {
    for (const { text, letters } of pieces) {
      letters[0].before(text);
      letters.forEach((l) => l.remove());
    }
    if (!named) el.removeAttribute("aria-label");
  }, spread + 420);
};

/** Line icons draw themselves. */
const drawIcons = (box: Element, delay: number) =>
  box.querySelectorAll<SVGGeometryElement>(".brand-gradient > svg *").forEach((shape) => {
    const length = shape.getTotalLength?.();
    if (length)
      shape.animate([{ strokeDasharray: `${length}`, strokeDashoffset: length }, { strokeDasharray: `${length}`, strokeDashoffset: 0 }], {
        duration: 900, delay: delay + 150, easing: "ease-in-out", fill: "backwards",
      });
  });

const REVEAL = "h2, h3, p, .reveal, .card-elevated, details, dl, table, form, address, .heading-line";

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
        if (target.matches("h2")) {
          revealLetters(target as HTMLElement);
          continue;
        }
        if (target.matches(".heading-line")) {
          target.animate([{ transform: "scaleX(0)" }, { transform: "none" }], { duration: 700, delay: 200, easing: EASE, fill: "backwards" });
          continue;
        }
        // Cards come from further below than text
        const card = target.matches(".reveal, .card-elevated");
        const distance = card ? (phone ? 28 : 64) : phone ? 12 : 20;
        const delay = Math.min(n, 8) * (phone ? 50 : 90);
        target.animate([{ opacity: 0, transform: `translateY(${distance}px)` }, { opacity: 1, transform: "none" }], {
          duration: card ? (phone ? 500 : 800) : phone ? 350 : 550, delay, easing: EASE, fill: "backwards",
        });
        if (card) drawIcons(target, delay);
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
