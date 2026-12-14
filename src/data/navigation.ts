import {
  BookOpen, BriefcaseBusiness, Building2, Cpu, FileText, GraduationCap, HeartPulse, Lightbulb, Megaphone, Plane, School,
  Sparkles, Sun, Users, type LucideIcon,
} from "lucide-react";
import { caseStudies, isTodo, leaders } from "@/data/site-facts";
import { isUnitLive, units } from "@/data/units";
import { SHOW_BLOG } from "@/lib/links";

export interface MenuItem {
  label: string;
  desc: string;
  icon: LucideIcon;
  /** Left out only for a unit that has not launched yet. */
  to?: string;
  /** Shows a "Soon" label until there is something to see. */
  soon?: boolean;
}
export interface MenuGroup {
  label: string;
  items: MenuItem[];
  /** Extra addresses that highlight this menu. */
  match?: string[];
  /** Card on the right of the open menu. */
  feature: { title: string; text: string; action: string; to: string; icon: LucideIcon };
}
export type MenuEntry = MenuGroup | { label: string; to: string };

const marketing = units.find((u) => u.name === "Aspireedge Marketing");

/** The whole header menu, in order. Solutions always go Technical, then Learning, then Marketing. */
export const menu: MenuEntry[] = [
  { label: "Home", to: "/" },
  {
    label: "Our Solutions",
    items: [
      { label: "Technical Services", desc: "AI, data, software and web solutions for businesses.", icon: Cpu, to: "/services" },
      { label: "Aspireedge Learning: Courses", desc: "17 practical courses in AI, data, coding, business and design.", icon: GraduationCap, to: "/courses" },
      { label: "Aspireedge Learning: Internships", desc: "Real projects with a mentor and a certificate.", icon: BriefcaseBusiness, to: "/internships" },
      {
        label: "Marketing", desc: "Digital marketing and branding to help you grow online.", icon: Megaphone,
        ...(marketing && isUnitLive(marketing) ? { to: marketing.url } : { soon: true }),
      },
    ],
    match: ["/workshops"],
    feature: {
      title: "Build your first AI agent", icon: Sparkles,
      text: "Join our live online workshop on 16 January 2027. The fee is ₹99.",
      action: "See the workshop", to: "/workshops/build-your-first-ai-agent",
    },
  },
  {
    label: "Industry",
    items: [
      { label: "Medical & Pharma", desc: "Less paperwork, easier access to records and reports.", icon: HeartPulse, to: "/industries/medical-pharma" },
      { label: "Education", desc: "Websites, portals and AI help for schools and colleges.", icon: School, to: "/industries/education" },
      { label: "Solar", desc: "Enquiries, quotes and plant data in one place.", icon: Sun, to: "/industries/solar" },
      { label: "Travel & Hospitality", desc: "Direct bookings and faster answers for guests.", icon: Plane, to: "/industries/travel-hospitality" },
      { label: "Enterprises", desc: "Connected systems, reporting and AI agents for teams.", icon: Building2, to: "/industries/enterprises" },
      { label: "AI", desc: "Data, engineering and interfaces for AI products.", icon: Sparkles, to: "/industries/ai" },
      { label: "Marketing", desc: "Campaign data, landing pages and content workflows.", icon: Megaphone, to: "/industries/marketing" },
    ],
    feature: {
      title: "Technology that fits your field", icon: Building2,
      text: "See the common problems in each industry and how our technical team can help.",
      action: "See all industries", to: "/industries",
    },
  },
  { label: "Product", to: "/products" },
  {
    label: "Insight",
    items: [
      { label: "Blogs", desc: "Plain-language guides on AI, data, coding and careers.", icon: BookOpen, to: "/blog", soon: !SHOW_BLOG },
      { label: "Case Studies", desc: "The problem, the work and the result, project by project.", icon: FileText, to: "/case-studies", soon: isTodo(caseStudies) },
    ],
    feature: {
      title: "Have a question first?", icon: Lightbulb,
      text: "Short, direct answers about our services, courses, internships and workshop.",
      action: "Read the FAQ", to: "/faq",
    },
  },
  {
    label: "About Us",
    items: [
      { label: "Overview", desc: "Who we are, what we do and where to find us.", icon: BriefcaseBusiness, to: "/about" },
      { label: "Leadership Team", desc: "The people who lead Aspireedge.", icon: Users, to: "/leadership", soon: isTodo(leaders) },
      { label: "Our Culture", desc: "How we work with learners, clients and each other.", icon: GraduationCap, to: "/culture" },
      { label: "Thought Leadership", desc: "Our views on AI, data and skills.", icon: Lightbulb, to: "/thought-leadership" },
    ],
    feature: {
      title: "Meet Aspireedge", icon: Users,
      text: "An EdTech and technology services company in Bhubaneswar, Odisha, India.",
      action: "Discover Aspireedge", to: "/about",
    },
  },
  { label: "Career", to: "/careers" },
];
