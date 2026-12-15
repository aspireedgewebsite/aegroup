/** Things that sit on top of every page: the analytics choice and background scripts. */
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { analyticsEnabled, savedConsent, setConsent, startAnalytics } from "@/lib/analytics";

/** Asks before analytics cookies are used. Never shown while no analytics ID is set. */
export const AnalyticsChoice = () => {
  const [ask, setAsk] = useState(false);

  useEffect(() => {
    startAnalytics();
    setAsk(analyticsEnabled && !savedConsent());
    if (import.meta.env.PROD && "serviceWorker" in navigator) {
      const register = () => navigator.serviceWorker.register("/sw.js").catch(() => undefined);
      if (document.readyState === "complete") register();
      else window.addEventListener("load", register, { once: true });
    }
  }, []);

  if (!ask) return null;
  const choose = (choice: "granted" | "denied") => () => {
    setConsent(choice);
    setAsk(false);
  };
  return (
    <div role="region" aria-label="Analytics cookies" className="fixed z-50 bottom-6 inset-x-4 md:right-auto md:max-w-sm bg-card rounded-xl border border-border shadow-2xl p-5">
      <p className="mb-4">May we use analytics cookies to see which pages are useful? The site works the same either way.</p>
      <div className="flex gap-3">
        <Button onClick={choose("granted")}>Allow</Button>
        <Button variant="outline" onClick={choose("denied")}>
          No thanks
        </Button>
      </div>
    </div>
  );
};
