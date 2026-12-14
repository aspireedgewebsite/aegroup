/**
 * Google Analytics 4 and Microsoft Clarity, loaded only when:
 * 1. an ID is set (VITE_GA_ID / VITE_CLARITY_ID, see .env.example), and
 * 2. the visitor has interacted with the page or the browser is idle, so speed is not affected.
 * GA4 uses Consent Mode and stays cookieless until the visitor accepts. Clarity only starts after they accept.
 */
const GA_ID: string | undefined = import.meta.env.VITE_GA_ID;
const CLARITY_ID: string | undefined = import.meta.env.VITE_CLARITY_ID;
const CONSENT_KEY = "aspireedge-analytics";

export const analyticsEnabled = Boolean(GA_ID || CLARITY_ID);

type Choice = "granted" | "denied";
export const savedConsent = (): Choice | null => {
  try {
    return localStorage.getItem(CONSENT_KEY) as Choice | null;
  } catch {
    return null;
  }
};

const w = (typeof window === "undefined" ? {} : window) as unknown as {
  dataLayer: unknown[];
  clarity: ((...args: unknown[]) => void) & { q?: unknown[] };
};

function gtag(..._args: unknown[]) {
  // Google's tag reads the "arguments" object itself, not an array
  // eslint-disable-next-line prefer-rest-params
  (w.dataLayer ||= []).push(arguments);
}

const addScript = (src: string) => {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.append(s);
};

const startClarity = () => {
  if (!CLARITY_ID || w.clarity) return;
  w.clarity = (...args) => {
    (w.clarity.q ||= []).push(args);
  };
  addScript(`https://www.clarity.ms/tag/${CLARITY_ID}`);
};

export const setConsent = (choice: Choice) => {
  try {
    localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    // Private browsing: the choice simply lasts for this visit
  }
  gtag("consent", "update", { analytics_storage: choice });
  if (choice === "granted") startClarity();
};

export const track = (event: string, params: Record<string, unknown> = {}) => {
  if (GA_ID) gtag("event", event, { page_path: location.pathname, ...params });
};

/** One listener for every link. A link's data-track attribute names its event; others are recognised by address. */
const onClick = (e: MouseEvent) => {
  const el = (e.target as Element | null)?.closest?.<HTMLAnchorElement>("a[href], [data-track]");
  if (!el) return;
  const href = el.getAttribute("href") ?? "";
  const named = el.dataset.track;
  const label = el.dataset.label ?? (el.textContent ?? "").trim().slice(0, 80);
  if (named) track(named, { label });
  if (href.includes("wa.me")) track("whatsapp_click", { label });
  else if (href.startsWith("tel:")) track("call_click");
  else if (href.startsWith("mailto:")) track("email_click");
  else if (href.includes("lms.aspireedgegroup.com")) track("outbound_lms_click", { label });
};

let started = false;
export const startAnalytics = () => {
  if (!analyticsEnabled || started) return;
  started = true;
  const choice = savedConsent();
  gtag("consent", "default", {
    ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: choice ?? "denied",
  });
  gtag("js", new Date());
  // Page views, including moves between pages, are counted by GA4's enhanced measurement
  if (GA_ID) gtag("config", GA_ID);
  document.addEventListener("click", onClick, { capture: true });

  const events = ["pointerdown", "keydown", "scroll"] as const;
  let loaded = false;
  const load = () => {
    if (loaded) return;
    loaded = true;
    events.forEach((ev) => removeEventListener(ev, load));
    if (GA_ID) addScript(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);
    if (choice === "granted") startClarity();
  };
  events.forEach((ev) => addEventListener(ev, load, { once: true, passive: true }));
  setTimeout(() => ("requestIdleCallback" in window ? requestIdleCallback(load) : load()), 6000);
};
