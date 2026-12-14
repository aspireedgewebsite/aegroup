import { Link } from "react-router-dom";
import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Logo from "@/components/Logo";
import { Nap, TodoNote } from "@/components/PageParts";
import { socialProfiles } from "@/components/Social";
import { brand, known, office, socials, workshop } from "@/data/site-facts";
import { isUnitLive, units } from "@/data/units";
import { SHOW_BLOG, SHOW_VIDEOS } from "@/lib/links";

const quickLinks = [
  { label: "About Aspireedge", to: "/about" },
  { label: "Technical services", to: "/services" },
  { label: "Industries", to: "/industries" },
  { label: "All courses", to: "/courses" },
  { label: "Internships", to: "/internships" },
  { label: "AI Agent workshop", to: workshop.path },
  { label: "Courses in Bhubaneswar", to: "/bhubaneswar" },
  ...(SHOW_BLOG ? [{ label: "Blog", to: "/blog" }] : []),
  ...(SHOW_VIDEOS ? [{ label: "Videos", to: "/videos" }] : []),
  { label: "Career", to: "/careers" },
  { label: "FAQ", to: "/faq" },
  { label: "Contact", to: "/contact" },
];

const legalLinks = [
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Terms & Conditions", to: "/terms" },
];

const headingClass = "font-heading font-semibold text-primary-foreground mb-4 uppercase tracking-wider";
const linkClass =
  "inline-flex items-center min-h-12 sm:min-h-10 text-primary-foreground/80 hover:text-accent transition-colors focus-visible:outline-none focus-visible:text-accent";

const Footer = () => {
  return (
    <footer className="relative bg-deep text-primary-foreground overflow-hidden pb-16 md:pb-0">
      {/* Brand gradient line on top */}
      <div className="h-1 brand-gradient" aria-hidden="true" />
      {/* Soft background glows */}
      <div className="absolute -top-64 -left-64 w-[40rem] h-[40rem] soft-glow text-primary/20" aria-hidden="true" />
      <div className="absolute -bottom-64 -right-64 w-[40rem] h-[40rem] soft-glow text-accent/10" aria-hidden="true" />

      <div className="container mx-auto relative px-4 md:px-8 lg:px-16 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link to="/" aria-label="Aspireedge home" className="inline-block">
              {/* White version of the logo for the dark background */}
              <Logo alt="" className="h-10 w-auto brightness-0 invert" />
            </Link>
            <p className="text-primary-foreground/80 leading-relaxed mt-5 max-w-xs">
              Technology services, courses and internships from Bhubaneswar, Odisha.
            </p>
            <ul className="flex flex-wrap gap-3 mt-6">
              {socialProfiles.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Aspireedge on ${s.name} (opens in a new tab)`}
                    className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-primary-foreground/90 transition-colors hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <s.icon size={20} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <TodoNote of={socials.facebook} /> <TodoNote of={socials.x} /> <TodoNote of={socials.youtube} />
          </div>

          {/* Quick Links */}
          <nav className="lg:col-span-2" aria-label="Quick links">
            <h2 className={headingClass}>Quick Links</h2>
            <ul>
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
            <h2 className={headingClass}>Our Units</h2>
            <ul>
              {units.map((u) => {
                const body = (
                  <>
                    <span className="w-7 h-7 rounded-lg brand-gradient flex items-center justify-center shrink-0">
                      <u.icon size={14} className="text-white" aria-hidden="true" />
                    </span>
                    {u.name}
                  </>
                );
                return (
                  <li key={u.name}>
                    {!isUnitLive(u) ? (
                      <span className="inline-flex items-center gap-2.5 min-h-12 sm:min-h-10 text-primary-foreground/80">
                        {body}
                        <span className="text-sm font-semibold text-accent bg-accent/10 rounded-full px-2 py-0.5">Soon</span>
                      </span>
                    ) : u.url.startsWith("/") ? (
                      <Link to={u.url} className={`gap-2.5 ${linkClass}`}>
                        {body}
                      </Link>
                    ) : (
                      <a href={u.url} target="_blank" rel="noopener noreferrer" className={`gap-2.5 ${linkClass}`}>
                        {body}
                        <ArrowUpRight size={16} aria-hidden="true" />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Name, address and phone */}
          <div className="lg:col-span-3">
            <h2 className={headingClass}>Get in Touch</h2>
            <Nap className="text-primary-foreground/80 mb-3" />
            <ul>
              <li>
                <a href={known(office.directionsUrl)} target="_blank" rel="noopener noreferrer" className={`gap-3 ${linkClass}`}>
                  <MapPin size={18} className="text-accent" aria-hidden="true" /> Get directions
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a href={`tel:${brand.phoneE164}`} className={`gap-3 ${linkClass}`}>
                  <Phone size={18} className="text-accent" aria-hidden="true" /> Call Aspireedge
                </a>
              </li>
              <li>
                <a href={`mailto:${brand.email}`} className={`gap-3 ${linkClass}`}>
                  <Mail size={18} className="text-accent" aria-hidden="true" />
                  <span className="break-all sm:break-normal">{brand.email}</span>
                </a>
              </li>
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
        <div className="border-t border-white/10 pt-6 sm:pr-16 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left space-y-1">
            <p className="text-primary-foreground/80">
              © {new Date().getFullYear()} Aspireedge Private Limited. All rights reserved.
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
            className="group inline-flex items-center gap-2 min-h-12 text-primary-foreground/80 hover:text-accent transition-colors focus-visible:outline-none focus-visible:text-accent"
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
