/** Motion that belongs to the whole site: page changes, the loading bar, scroll reveal and the back-to-top button. */
import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import { EASE, fadeInImages, isPhone, motionOff, startReveal, useBrowserLayoutEffect, whenIdle } from "@/lib/motion";

/** Thin bar at the top while the next page is on its way. */
const LoadingBar = ({ pathname }: { pathname: string }) => {
  const bar = useRef<HTMLDivElement>(null);
  const running = useRef<Animation>();

  useEffect(() => {
    const start = () => {
      if (motionOff() || !bar.current) return;
      running.current?.cancel();
      running.current = bar.current.animate(
        [{ opacity: 1, transform: "scaleX(0)" }, { opacity: 1, transform: "scaleX(0.7)", offset: 0.1 }, { opacity: 1, transform: "scaleX(0.95)" }],
        { duration: 8000, easing: "ease-out" },
      );
    };
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.("a");
      if (!link || link.target || link.origin !== location.origin || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (link.pathname !== location.pathname) start();
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  // The new page is here: fill the bar and fade it out
  useEffect(() => {
    if (!running.current) return;
    running.current.cancel();
    running.current = undefined;
    bar.current?.animate(
      [{ opacity: 1, transform: "scaleX(0.8)" }, { opacity: 1, transform: "scaleX(1)", offset: 0.5 }, { opacity: 0, transform: "scaleX(1)" }],
      { duration: 400, easing: "ease-out" },
    );
  }, [pathname]);

  return <div ref={bar} aria-hidden="true" className="fixed top-0 inset-x-0 h-[3px] z-[70] bg-accent origin-left opacity-0 pointer-events-none" />;
};

const BackToTop = () => {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      type="button"
      aria-label="Back to the top of the page"
      onClick={() => window.scrollTo({ top: 0, behavior: motionOff() ? "auto" : "smooth" })}
      className={`back-to-top fixed z-40 right-7 w-12 h-12 rounded-full bg-white border border-border text-primary shadow-lg flex items-center justify-center transition-[opacity,transform,visibility] duration-300 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
        shown ? "visible opacity-100 translate-y-0" : "invisible opacity-0 translate-y-2"
      }`}
    >
      <ArrowUp size={20} aria-hidden="true" />
    </button>
  );
};

const Motion = () => {
  const { pathname, key, hash } = useLocation();
  // A press on a link to the page that is already open counts as a new visit
  const again = useNavigationType() === "PUSH" && !hash ? key : "";
  const loaded = useRef(false);

  // Page changes: the new page fades in and slides up a little. Never on the first page, so that it paints at once.
  useBrowserLayoutEffect(() => {
    if (!loaded.current || motionOff()) return;
    document.getElementById("main")?.animate(
      [{ opacity: 0, transform: `translateY(${isPhone() ? 6 : 12}px)` }, { opacity: 1, transform: "none" }],
      { duration: 250, easing: EASE },
    );
  }, [pathname, again]);

  useEffect(() => {
    let stop: (() => void) | undefined;
    const begin = () => {
      document.documentElement.classList.add("js-motion");
      const main = document.getElementById("main")!;
      stop = startReveal(main);
      fadeInImages(main);
    };
    let cancel: (() => void) | undefined;
    if (loaded.current) begin();
    else cancel = whenIdle(begin);
    loaded.current = true;
    return () => {
      cancel?.();
      stop?.();
    };
  }, [pathname]);

  return (
    <>
      <LoadingBar pathname={pathname} />
      <BackToTop />
    </>
  );
};

export default Motion;
