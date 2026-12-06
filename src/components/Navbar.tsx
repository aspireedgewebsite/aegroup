import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import logo from "@/assets/aspireedge-logo.png";

/** Plain links; "Contact" is shown separately as a button. */
const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
];
const contactPath = "/contact";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu when the page changes
  useEffect(() => setOpen(false), [location.pathname]);

  const isActive = (path: string) => location.pathname === path;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white transition-shadow duration-300 ${
        scrolled ? "shadow-[0_6px_24px_-12px_hsl(220_79%_13%/0.35)]" : ""
      }`}
    >
      <nav aria-label="Main" className="container mx-auto h-16 px-4 flex items-center justify-between">
        <Link to="/" className="flex items-center shrink-0" aria-label="Aspireedge home">
          <img src={logo} alt="Aspireedge" className="h-9 md:h-10 w-auto" />
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.path} className="relative">
                <Link
                  to={link.path}
                  aria-current={isActive(link.path) ? "page" : undefined}
                  className={`block py-5 text-[15px] font-medium transition-colors focus-visible:outline-none focus-visible:text-primary ${
                    isActive(link.path) ? "text-primary" : "text-foreground/70 hover:text-primary"
                  }`}
                >
                  {link.label}
                </Link>
                {isActive(link.path) && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-0 right-0 bottom-3 h-[3px] rounded-full brand-gradient"
                    transition={{ type: "spring", stiffness: 500, damping: 40 }}
                  />
                )}
              </li>
            ))}
          </ul>
          <Link
            to={contactPath}
            aria-current={isActive(contactPath) ? "page" : undefined}
            className={`group inline-flex items-center gap-2 h-10 px-5 rounded-full text-sm font-semibold text-white brand-gradient shadow-md transition-all hover:shadow-lg hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
              isActive(contactPath) ? "ring-2 ring-primary/30 ring-offset-2" : ""
            }`}
          >
            Contact Us
            <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="md:hidden w-10 h-10 rounded-lg text-foreground hover:bg-muted flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Thin brand line under the header */}
      <div className="h-[2px] brand-gradient opacity-80" aria-hidden="true" />

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="md:hidden bg-white border-t border-border overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="container mx-auto px-4 py-3 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  aria-current={isActive(link.path) ? "page" : undefined}
                  className={`flex items-center justify-between px-3 py-3 rounded-lg text-[15px] font-medium ${
                    isActive(link.path) ? "text-primary bg-primary/5" : "text-foreground/80 hover:bg-muted"
                  }`}
                >
                  {link.label}
                  {isActive(link.path) && <span className="w-1.5 h-1.5 rounded-full brand-gradient" />}
                </Link>
              ))}
              <Link
                to={contactPath}
                className="mt-2 flex items-center justify-center gap-2 h-11 rounded-full text-sm font-semibold text-white brand-gradient"
              >
                Contact Us <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
