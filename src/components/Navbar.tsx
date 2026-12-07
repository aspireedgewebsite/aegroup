import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowRight, ArrowUpRight } from "lucide-react";
import logo from "@/assets/aspireedge-logo.png";
import { units, isUnitLive } from "@/data/units";

/** Main links; "Contact Us" is shown separately as a button. `match` lists extra paths that also highlight the link. */
const navLinks: { label: string; path: string; match?: string[] }[] = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Technical Services", path: "/services" },
  { label: "Courses / Internships", path: "/courses", match: ["/internships"] },
];
const contactPath = "/contact";

/**
 * "Marketing" follows the Aspireedge Marketing unit in src/data/units.ts:
 * a "Soon" label until that unit is set live with a URL, then a link to it (new tab).
 */
const marketingUnit = units.find((u) => u.name === "Aspireedge Marketing");
const marketingUrl = marketingUnit && isUnitLive(marketingUnit) ? marketingUnit.url : "";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu when the page changes
  useEffect(() => setOpen(false), [location.pathname]);

  // While the mobile menu is open: Esc closes it (focus goes back to the toggle) and focus moves into it
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    menuRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (path: string, match: string[] = []) => [path, ...match].includes(location.pathname);
  const close = () => setOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white transition-shadow duration-300 ${
        scrolled ? "shadow-[0_6px_24px_-12px_hsl(220_79%_13%/0.35)]" : ""
      }`}
    >
      <nav aria-label="Main" className="container mx-auto h-16 px-4 md:px-8 flex items-center gap-6">
        <Link to="/" className="flex items-center shrink-0" aria-label="Aspireedge home">
          <img src={logo} alt="Aspireedge" className="h-8 md:h-9 w-auto" />
        </Link>

        {/* Desktop links, centred */}
        <ul className="hidden lg:flex flex-1 items-center justify-center gap-7 xl:gap-9">
          {navLinks.map((link) => {
            const active = isActive(link.path, link.match);
            return (
              <li key={link.path} className="relative group">
                <Link
                  to={link.path}
                  aria-current={active ? "page" : undefined}
                  className={`block py-5 text-[15px] font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:text-primary ${
                    active ? "text-primary" : "text-foreground/70 hover:text-primary"
                  }`}
                >
                  {link.label}
                </Link>
                {active ? (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-0 right-0 bottom-3 h-[3px] rounded-full brand-gradient"
                    transition={{ type: "spring", stiffness: 500, damping: 40 }}
                  />
                ) : (
                  // Subtle hover / focus underline for the other links
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 bottom-3 h-[2px] rounded-full bg-primary/40 origin-left scale-x-0 transition-transform duration-200 group-hover:scale-x-100 group-focus-within:scale-x-100"
                  />
                )}
              </li>
            );
          })}
          <li className="relative group">
            {marketingUrl ? (
              <a
                href={marketingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 py-5 text-[15px] font-medium whitespace-nowrap text-foreground/70 hover:text-primary transition-colors focus-visible:outline-none focus-visible:text-primary"
              >
                Marketing
                <ArrowUpRight size={14} aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 py-5 text-[15px] font-medium whitespace-nowrap text-foreground/50 cursor-default">
                Marketing
                <span className="text-[10px] font-semibold uppercase tracking-wide text-primary bg-primary/10 rounded-full px-2 py-0.5">
                  Soon
                </span>
              </span>
            )}
          </li>
        </ul>

        {/* Contact button, far right */}
        <Link
          to={contactPath}
          aria-current={isActive(contactPath) ? "page" : undefined}
          className={`hidden lg:inline-flex ml-auto lg:ml-0 shrink-0 group items-center gap-2 h-10 px-5 rounded-full text-sm font-semibold text-white brand-gradient shadow-md transition-all hover:shadow-lg hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
            isActive(contactPath) ? "ring-2 ring-primary/30 ring-offset-2" : ""
          }`}
        >
          Contact Us
          <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
        </Link>

        {/* Mobile / tablet toggle */}
        <button
          ref={toggleRef}
          type="button"
          className="lg:hidden ml-auto w-10 h-10 rounded-lg text-foreground hover:bg-muted flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
      </nav>

      {/* Thin brand line under the header */}
      <div className="h-[2px] brand-gradient opacity-80" aria-hidden="true" />

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop: tapping outside the menu closes it */}
            <motion.div
              className="lg:hidden fixed inset-0 top-[66px] -z-10 bg-deep/30"
              aria-hidden="true"
              onClick={close}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            />
            <motion.div
              id="mobile-menu"
              ref={menuRef}
              role="region"
              aria-label="Mobile menu"
              className="lg:hidden bg-white border-t border-border overflow-hidden shadow-lg"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <ul className="container mx-auto px-4 md:px-8 py-3 space-y-1">
                {navLinks.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      onClick={close}
                      aria-current={isActive(link.path, link.match) ? "page" : undefined}
                      className={`flex items-center justify-between px-3 py-3 rounded-lg text-[15px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                        isActive(link.path, link.match) ? "text-primary bg-primary/5" : "text-foreground/80 hover:bg-muted hover:text-primary"
                      }`}
                    >
                      {link.label}
                      {isActive(link.path, link.match) && (
                        <span className="w-1.5 h-1.5 rounded-full brand-gradient" aria-hidden="true" />
                      )}
                    </Link>
                  </li>
                ))}
                <li>
                  {marketingUrl ? (
                    <a
                      href={marketingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={close}
                      className="flex items-center justify-between px-3 py-3 rounded-lg text-[15px] font-medium text-foreground/80 hover:bg-muted hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      Marketing
                      <ArrowUpRight size={16} aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  ) : (
                    <span className="flex items-center justify-between px-3 py-3 rounded-lg text-[15px] font-medium text-foreground/50">
                      Marketing
                      <span className="text-[10px] font-semibold uppercase tracking-wide text-primary bg-primary/10 rounded-full px-2 py-0.5">
                        Soon
                      </span>
                    </span>
                  )}
                </li>
                <li className="pt-2">
                  <Link
                    to={contactPath}
                    onClick={close}
                    aria-current={isActive(contactPath) ? "page" : undefined}
                    className="flex items-center justify-center gap-2 h-11 rounded-full text-sm font-semibold text-white brand-gradient focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    Contact Us <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
