import { Cpu, GraduationCap, Megaphone, type LucideIcon } from "lucide-react";
import { LMS_URL } from "@/lib/links";

export interface Unit {
  name: string;
  desc: string;
  url: string;
  live: boolean;
  icon: LucideIcon;
}

/**
 * Aspireedge units — used by the homepage "Explore Aspireedge" cards and the footer.
 * To launch a unit: set `live: true` and paste its URL
 * (e.g. "https://marketing.aspireedgegroup.com"). No other code change needed.
 */
export const units: Unit[] = [
  {
    name: "Aspireedge Technical",
    desc: "AI, data, software and web solutions for businesses.",
    url: "",
    live: false,
    icon: Cpu,
  },
  {
    name: "Aspireedge Learning",
    desc: "Online courses and professional training to build career-ready skills.",
    url: LMS_URL,
    live: true,
    icon: GraduationCap,
  },
  {
    name: "Aspireedge Marketing",
    desc: "Digital marketing and branding to help you grow online.",
    url: "",
    live: false,
    icon: Megaphone,
  },
];

/** A unit is clickable only when it is live and has a URL. */
export const isUnitLive = (u: Unit) => u.live && Boolean(u.url);
