/** Things that sit on top of every page: the phone action bar, the analytics choice and background scripts. */
import { useEffect, useState } from "react";
import { GraduationCap, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon, openWhatsAppWithContext } from "@/components/WhatsAppButton";
import { brand } from "@/data/site-facts";
import { analyticsEnabled, savedConsent, setConsent, startAnalytics } from "@/lib/analytics";
import { lmsLinkProps, whatsappUrl } from "@/lib/links";

const item = "flex flex-col items-center justify-center gap-0.5 min-h-14 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary";

/** Call, WhatsApp and Enroll, always in reach on phones. */
export const MobileBar = () => (
  <nav aria-label="Quick actions" className="md:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-3 bg-white border-t border-border shadow-[0_-6px_24px_-12px_hsl(220_79%_13%/0.35)]">
    <a href={`tel:${brand.phoneE164}`} className={item}>
      <Phone size={20} aria-hidden="true" /> Call
    </a>
    <a href={whatsappUrl()} onClick={openWhatsAppWithContext} target="_blank" rel="noopener noreferrer" className={item}>
      <WhatsAppIcon size={20} /> WhatsApp
    </a>
    <a {...lmsLinkProps} className={`${item} bg-primary text-primary-foreground`} data-track="enroll_click" data-label="Mobile bar">
      <GraduationCap size={20} aria-hidden="true" /> Enroll
    </a>
  </nav>
);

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
    <div role="region" aria-label="Analytics cookies" className="fixed z-50 bottom-16 md:bottom-6 inset-x-4 md:right-auto md:max-w-sm bg-card rounded-xl border border-border shadow-2xl p-5">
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
