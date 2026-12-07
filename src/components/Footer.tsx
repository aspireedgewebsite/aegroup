import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook, ArrowUp, ArrowUpRight } from "lucide-react";
import logo from "@/assets/aspireedge-logo.png";
import { units, isUnitLive } from "@/data/units";

/** X (formerly Twitter) logo, drawn to match the lucide icon size. */
const XIcon = ({ size = 16, ...props }: { size?: number } & React.SVGProps<SVGSVGElement>) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
  </svg>
);

/**
 * Social profiles, in this order. Paste each profile URL below;
 * an icon with an empty URL is shown but not clickable.
 */
const socials = [
  { name: "LinkedIn", icon: Linkedin, url: "https://www.linkedin.com/company/aspireedgeprivatelimited/" },
  { name: "Instagram", icon: Instagram, url: "https://www.instagram.com/aspireedgegroup" },
  { name: "Facebook", icon: Facebook, url: "" },
  { name: "X (Twitter)", icon: XIcon, url: "" },
];

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Courses", to: "/courses" },
  { label: "Internships", to: "/internships" },
  { label: "Technical Services", to: "/services" },
  { label: "Contact Us", to: "/contact" },
];

const legalLinks = [
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Terms & Conditions", to: "/terms" },
];

const contact = [
  { icon: Mail, label: "connect@aspireedgegroup.com", href: "mailto:connect@aspireedgegroup.com" },
  { icon: Phone, label: "+91 7205729525", href: "tel:+917205729525" },
  { icon: MapPin, label: "Bhubaneswar, Odisha, India", href: "" },
];

const socialClass =
  "w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-primary-foreground/80 transition-all";

const headingClass = "font-heading font-semibold text-primary-foreground mb-5 text-sm uppercase tracking-wider";
const linkClass =
  "text-primary-foreground/65 hover:text-accent transition-colors focus-visible:outline-none focus-visible:text-accent";

const Footer = () => {
  return (
    <footer className="relative bg-deep text-primary-foreground overflow-hidden">
      {/* Brand gradient line on top */}
      <div className="h-1 brand-gradient" aria-hidden="true" />
      {/* Soft background glows */}
      <div className="absolute -top-40 -left-40 w-[28rem] h-[28rem] bg-primary/20 rounded-full blur-3xl" aria-hidden="true" />
      <div className="absolute -bottom-40 -right-40 w-[28rem] h-[28rem] bg-accent/10 rounded-full blur-3xl" aria-hidden="true" />

      <div className="container mx-auto relative px-4 md:px-8 lg:px-16 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link to="/" aria-label="Aspireedge home" className="inline-block">
              {/* White version of the logo for the dark background */}
              <img src={logo} alt="Aspireedge" className="h-10 w-auto brightness-0 invert" />
            </Link>
            <p className="text-primary-foreground/65 text-sm leading-relaxed mt-5 max-w-xs">
              Empowering careers through cutting-edge skills and technology. Building the next generation of tech
              professionals.
            </p>
            <div className="flex gap-3 mt-6">
              {socials.map((s) =>
                s.url ? (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Aspireedge on ${s.name} (opens in a new tab)`}
                    className={`${socialClass} hover:brand-gradient hover:border-transparent hover:text-white hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent`}
                  >
                    <s.icon size={17} aria-hidden="true" />
                  </a>
                ) : (
                  <span key={s.name} title={s.name} aria-label={s.name} role="img" className={socialClass}>
                    <s.icon size={17} aria-hidden="true" />
                  </span>
                ),
              )}
            </div>
          </div>

          {/* Quick Links */}
          <nav className="lg:col-span-2" aria-label="Quick links">
            <h4 className={headingClass}>Quick Links</h4>
            <ul className="space-y-3 text-sm">
              {quickLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Our Units */}
          <div className="lg:col-span-3">
            <h4 className={headingClass}>Our Units</h4>
            <ul className="space-y-3 text-sm">
              {units.map((u) => (
                <li key={u.name}>
                  {isUnitLive(u) ? (
                    <a
                      href={u.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group inline-flex items-center gap-2.5 ${linkClass}`}
                    >
                      <span className="w-7 h-7 rounded-lg brand-gradient flex items-center justify-center shrink-0">
                        <u.icon size={14} className="text-white" aria-hidden="true" />
                      </span>
                      {u.name}
                      <ArrowUpRight size={14} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2.5 text-primary-foreground/65">
                      <span className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                        <u.icon size={14} className="text-accent" aria-hidden="true" />
                      </span>
                      {u.name}
                      <span className="text-[10px] font-semibold uppercase tracking-wide text-accent bg-accent/10 rounded-full px-2 py-0.5">
                        Soon
                      </span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className={headingClass}>Get in Touch</h4>
            <ul className="space-y-4 text-sm">
              {contact.map((c) => {
                const body = (
                  <>
                    <span className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                      <c.icon size={16} className="text-accent" aria-hidden="true" />
                    </span>
                    <span className="pt-2 break-all sm:break-normal">{c.label}</span>
                  </>
                );
                return (
                  <li key={c.label}>
                    {c.href ? (
                      <a href={c.href} className={`flex items-start gap-3 ${linkClass}`}>
                        {body}
                      </a>
                    ) : (
                      <span className="flex items-start gap-3 text-primary-foreground/65">{body}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Wordmark: rounded letters like the logo, in the logo gradient, fading into the background */}
        <div className="mt-14 select-none" aria-hidden="true">
          <svg viewBox="0 0 1000 185" className="w-full h-auto block" preserveAspectRatio="xMidYMid meet">
            <defs>
              <linearGradient id="footer-wordmark-color" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#155EEF" />
                <stop offset="55%" stopColor="#008CFF" />
                <stop offset="100%" stopColor="#00C2FF" />
              </linearGradient>
              <linearGradient id="footer-wordmark-fade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fff" stopOpacity="0.75" />
                <stop offset="55%" stopColor="#fff" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#fff" stopOpacity="0" />
              </linearGradient>
              <mask id="footer-wordmark-mask">
                <rect width="1000" height="185" fill="url(#footer-wordmark-fade)" />
              </mask>
            </defs>
            <text
              x="500"
              y="172"
              textAnchor="middle"
              textLength="990"
              lengthAdjust="spacingAndGlyphs"
              fill="url(#footer-wordmark-color)"
              mask="url(#footer-wordmark-mask)"
              style={{ fontFamily: "'Fredoka', var(--font-heading)", fontWeight: 600, fontSize: 225 }}
            >
              Aspireedge
            </text>
          </svg>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <div className="text-center sm:text-left space-y-1">
            <p className="text-primary-foreground/60">
              © {new Date().getFullYear()} Aspireedge Private Limited. All rights reserved.
            </p>
            <p className="text-primary-foreground/50 text-xs">
              Aspireedge Private Limited · Bhubaneswar, Odisha, India
              {/* Registration details: add CIN / GSTIN here if wanted, e.g. " · CIN: U00000OD0000PTC000000 · GSTIN: 21XXXXXXXXXXXXX" */}
            </p>
          </div>
          <nav aria-label="Legal" className="flex items-center gap-5">
            {legalLinks.map((l) => (
              <Link key={l.to} to={l.to} className={linkClass}>
                {l.label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group inline-flex items-center gap-2 text-primary-foreground/60 hover:text-accent transition-colors focus-visible:outline-none focus-visible:text-accent"
          >
            Back to top
            <span className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:brand-gradient group-hover:border-transparent group-hover:text-white transition-all">
              <ArrowUp size={15} aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
