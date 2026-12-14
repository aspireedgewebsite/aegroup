import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import Logo from "@/components/Logo";
import { menu, type MenuGroup, type MenuItem } from "@/data/navigation";

const contactPath = "/contact";
const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";

const Soon = ({ className = "" }: { className?: string }) => (
  <span className={`${className} ml-2 text-xs font-semibold uppercase tracking-wide text-primary bg-primary/10 rounded-full px-2 py-0.5 align-middle`}>Soon</span>
);

/** One row in an open menu: icon, name, one line of text and an arrow. */
const MenuRow = ({ item, active, onNavigate }: { item: MenuItem; active: boolean; onNavigate: () => void }) => {
  const body = (
    <>
      <span
        className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
          active ? "brand-gradient text-white shadow-md" : "bg-primary/10 text-primary group-hover/row:bg-primary group-hover/row:text-white"
        }`}
      >
        <item.icon size={24} aria-hidden="true" />
      </span>
      <span className="flex-1 min-w-0">
        <span className="block font-semibold text-foreground">
          {item.label}
          {item.soon && <Soon />}
        </span>
        <span className="block text-muted-foreground leading-snug mt-0.5">{item.desc}</span>
      </span>
    </>
  );
  const row = "flex items-center gap-4 rounded-2xl p-3";
  if (!item.to) return <div className={row}>{body}</div>;
  const className = `group/row ${row} transition-colors ${focusRing} ${active ? "bg-primary/5" : "hover:bg-primary/5 focus-visible:bg-primary/5"}`;
  const arrow = (
    <ArrowRight
      size={20}
      aria-hidden="true"
      className={`shrink-0 transition-all group-hover/row:translate-x-1 group-hover/row:text-primary ${active ? "text-primary" : "text-muted-foreground/60"}`}
    />
  );
  return item.to.startsWith("/") ? (
    <Link to={item.to} onClick={onNavigate} aria-current={active ? "page" : undefined} className={className}>
      {body}
      {arrow}
    </Link>
  ) : (
    <a href={item.to} target="_blank" rel="noopener noreferrer" onClick={onNavigate} className={className}>
      {body}
      <span className="sr-only">(opens in a new tab)</span>
      {arrow}
    </a>
  );
};

/** Menus are always in the page's HTML (only hidden), so search engines can follow every link. */
const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuUsed, setMenuUsed] = useState(false);
  const { pathname } = useLocation();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number>();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(closeTimer.current);
    };
  }, []);

  const closeAll = () => {
    window.clearTimeout(closeTimer.current);
    setOpen(false);
    setOpenGroup(null);
  };

  // Close everything when the page changes
  useEffect(closeAll, [pathname]);

  // Esc closes the open menu and gives focus back to its button; clicking elsewhere closes it too
  useEffect(() => {
    if (!open && !openGroup) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (open) toggleRef.current?.focus();
      else if (navRef.current?.contains(document.activeElement))
        navRef.current.querySelector<HTMLButtonElement>(`button[data-group="${openGroup}"]`)?.focus();
      closeAll();
    };
    const onPointer = (e: PointerEvent) => {
      if (!open && !navRef.current?.contains(e.target as Node)) setOpenGroup(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, openGroup]);

  useEffect(() => {
    if (openGroup) setMenuUsed(true);
  }, [openGroup]);

  useEffect(() => {
    if (open) mobileRef.current?.querySelector<HTMLElement>("a, button")?.focus();
  }, [open]);

  const isActive = (path: string) => pathname === path || (path !== "/" && pathname.startsWith(`${path}/`));
  const isGroupActive = (g: MenuGroup) => [...g.items.map((i) => i.to ?? ""), ...(g.match ?? [])].some((p) => p.startsWith("/") && isActive(p)) ||
    (g.label === "Industry" && pathname === "/industries");

  // Mouse: open on hover, with a short delay before closing so the pointer can travel to the panel
  const hover = (label: string | null) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(closeTimer.current);
    if (label) setOpenGroup(label);
    else closeTimer.current = window.setTimeout(() => setOpenGroup(null), 180);
  };
  /** A mouse click never closes a menu that hovering has just opened. Touch and keyboard switch it on and off. */
  const toggleGroup = (label: string) => (e: React.MouseEvent) => {
    const byMouse = e.detail > 0 && window.matchMedia("(hover: hover)").matches;
    setOpenGroup((g) => (g === label && !byMouse ? null : label));
  };

  const topLink = (active: boolean) =>
    `shrinks relative flex items-center gap-1 h-16 text-base font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:text-primary focus-visible:underline underline-offset-8 ${
      active ? "text-primary" : "text-foreground/80 hover:text-primary"
    }`;
  const underline = <span aria-hidden="true" className="absolute left-0 right-0 bottom-3 h-[3px] rounded-full brand-gradient" />;

  return (
    <header
      className={`site-header fixed top-0 left-0 right-0 z-50 bg-white transition-shadow duration-300 ${
        scrolled ? "is-scrolled shadow-[0_6px_24px_-12px_hsl(220_79%_13%/0.35)]" : ""
      }`}
    >
      <nav ref={navRef} aria-label="Main" className="container mx-auto h-16 px-4 md:px-8 flex items-center gap-6">
        <Link to="/" className="shrinks origin-left flex items-center shrink-0" aria-label="Aspireedge home">
          <Logo alt="" priority className="h-8 md:h-9 w-auto" />
        </Link>

        {/* Desktop menu */}
        <ul className="hidden lg:flex flex-1 items-center justify-center gap-4 xl:gap-8">
          {menu.map((entry) => {
            if ("to" in entry) {
              const active = isActive(entry.to);
              return (
                <li key={entry.label}>
                  <Link to={entry.to} aria-current={active ? "page" : undefined} className={topLink(active)}>
                    {entry.label}
                    {entry.soon && <Soon className="hidden xl:inline" />}
                    {active && underline}
                  </Link>
                </li>
              );
            }
            const expanded = openGroup === entry.label && !open;
            const active = isGroupActive(entry);
            const id = `menu-${entry.label.toLowerCase().replace(/\W+/g, "-")}`;
            const { feature } = entry;
            return (
              <li
                key={entry.label}
                onPointerEnter={hover(entry.label)}
                onPointerLeave={hover(null)}
                onBlur={(e) => {
                  if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) setOpenGroup((g) => (g === entry.label ? null : g));
                }}
              >
                <button
                  type="button"
                  data-group={entry.label}
                  aria-expanded={expanded}
                  aria-controls={id}
                  onClick={toggleGroup(entry.label)}
                  className={topLink(active || expanded)}
                >
                  {entry.label}
                  <ChevronDown size={16} aria-hidden="true" className={`transition-transform duration-200 ${expanded ? "rotate-180" : ""}`} />
                  {active && underline}
                </button>
                <div
                  id={id}
                  className={`absolute left-1/2 -translate-x-1/2 top-full w-[min(70rem,calc(100vw-3rem))] pt-3 transition-[opacity,transform,visibility] duration-200 motion-reduce:transition-none ${
                    expanded ? "visible opacity-100 translate-y-0" : "invisible opacity-0 -translate-y-2 pointer-events-none"
                  }`}
                >
                  {/* A card in the middle of the page. The space above it belongs to the menu, so the pointer can cross it. */}
                  <div className="bg-white rounded-3xl border border-border shadow-2xl max-h-[calc(100vh-92px)] overflow-y-auto p-6 xl:p-8 grid grid-cols-[1fr_17rem] xl:grid-cols-[1fr_22rem] gap-6 xl:gap-8">
                    <ul className={`content-start grid gap-2 ${entry.items.length > 5 ? "grid-cols-2 gap-x-4" : ""}`}>
                      {entry.items.map((item) => (
                        <li key={item.label}>
                          <MenuRow item={item} active={Boolean(item.to && isActive(item.to))} onNavigate={closeAll} />
                        </li>
                      ))}
                    </ul>
                    <div className="border-l border-border pl-6 xl:pl-8">
                      <div className="hero-gradient overflow-hidden rounded-2xl aspect-[8/5] mb-5">
                        {/* Downloaded only when a menu is opened for the first time */}
                        {menuUsed && (
                          <img src={`/images/industries/${feature.photo}-640.webp`} alt="" width={640} height={400} className="w-full h-full object-cover" />
                        )}
                      </div>
                      <p className="font-heading text-xl font-bold text-foreground mb-1">{feature.title}</p>
                      <p className="text-muted-foreground mb-2">{feature.text}</p>
                      <Link
                        to={feature.to}
                        onClick={closeAll}
                        className={`group/cta inline-flex items-center gap-2 min-h-12 rounded font-semibold text-primary ${focusRing}`}
                      >
                        {feature.action}
                        <ArrowRight size={18} aria-hidden="true" className="transition-transform group-hover/cta:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <Link
          to={contactPath}
          aria-current={isActive(contactPath) ? "page" : undefined}
          className={`shrinks hidden lg:inline-flex shrink-0 group items-center gap-2 h-12 px-5 rounded-full text-base font-semibold text-white brand-gradient shadow-md transition-all hover:shadow-lg hover:-translate-y-0.5 ${focusRing} focus-visible:ring-offset-2 ${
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
          className={`lg:hidden ml-auto w-12 h-12 rounded-lg text-foreground hover:bg-muted flex items-center justify-center ${focusRing}`}
          onClick={() => {
            setOpenGroup(null);
            setOpen((o) => !o);
          }}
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
      {open && (
        <>
          {/* Backdrop: tapping outside the menu closes it */}
          <div className="lg:hidden fixed inset-0 top-[66px] -z-10 bg-deep/30" aria-hidden="true" onClick={closeAll} />
          <div
            id="mobile-menu"
            ref={mobileRef}
            role="region"
            aria-label="Mobile menu"
            className="lg:hidden bg-white border-t border-border shadow-lg max-h-[calc(100dvh-66px)] overflow-y-auto overscroll-contain"
          >
            <ul className="container mx-auto px-4 md:px-8 pt-3 pb-24 md:pb-6 space-y-1">
              {menu.map((entry) => {
                const top = (active: boolean) =>
                  `w-full min-h-12 flex items-center justify-between px-3 py-3 rounded-lg text-base font-medium text-left ${focusRing} ${
                    active ? "text-primary bg-primary/5" : "text-foreground/80 hover:bg-muted hover:text-primary"
                  }`;
                if ("to" in entry)
                  return (
                    <li key={entry.label}>
                      <Link to={entry.to} onClick={closeAll} aria-current={isActive(entry.to) ? "page" : undefined} className={top(isActive(entry.to))}>
                        <span>
                          {entry.label}
                          {entry.soon && <Soon />}
                        </span>
                      </Link>
                    </li>
                  );
                const expanded = openGroup === entry.label;
                const id = `mobile-${entry.label.toLowerCase().replace(/\W+/g, "-")}`;
                return (
                  <li key={entry.label}>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={id}
                      onClick={() => setOpenGroup(expanded ? null : entry.label)}
                      className={top(isGroupActive(entry))}
                    >
                      {entry.label}
                      <ChevronDown size={20} aria-hidden="true" className={`transition-transform ${expanded ? "rotate-180" : ""}`} />
                    </button>
                    <ul id={id} hidden={!expanded} className="py-1">
                      {entry.items.map((item) => (
                        <li key={item.label}>
                          <MenuRow item={item} active={Boolean(item.to && isActive(item.to))} onNavigate={closeAll} />
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
              <li className="pt-2">
                <Link
                  to={contactPath}
                  onClick={closeAll}
                  aria-current={isActive(contactPath) ? "page" : undefined}
                  className={`flex items-center justify-center gap-2 h-12 rounded-full text-base font-semibold text-white brand-gradient ${focusRing} focus-visible:ring-offset-2`}
                >
                  Contact Us <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>
        </>
      )}
    </header>
  );
};

export default Navbar;
