/**
 * Aspireedge Learning platform (LMS). Every Apply / Enroll / Register /
 * Join Internship / Get Started button sends people here.
 * Change it in this one place if the address ever moves.
 */
export const LMS_URL = "https://lms.aspireedgegroup.com";

/** Props for an <a> that opens the LMS in a new tab, safely. */
export const lmsLinkProps = {
  href: LMS_URL,
  target: "_blank",
  rel: "noopener noreferrer",
} as const;
