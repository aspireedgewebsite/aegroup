import { brand } from "@/data/site-facts";

export const SITE_URL = "https://aspireedgegroup.com";

/** Shown as "Last updated" and used in the sitemap. Change it when you change page content. */
export const CONTENT_UPDATED = "2026-12-15";

/**
 * Aspireedge Learning platform (LMS). Every Apply / Enroll / Register button sends people here.
 * Change it in this one place if the address ever moves.
 */
export const LMS_URL = "https://lms.aspireedgegroup.com";

/** Props for an <a> that opens the LMS in a new tab, safely. */
export const lmsLinkProps = {
  href: LMS_URL,
  target: "_blank",
  rel: "noopener noreferrer",
} as const;

/** A WhatsApp chat with the first message already written, e.g. about "the Data Science course". */
export const whatsappUrl = (about?: string) =>
  `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
    about ? `Hi Aspireedge, I'm interested in ${about}.` : "Hi Aspireedge, I'd like to know more.",
  )}`;

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** Show footer links to these pages once they have content. Checked by src/test/seo.test.ts. */
export const SHOW_BLOG = false;
export const SHOW_VIDEOS = false;
