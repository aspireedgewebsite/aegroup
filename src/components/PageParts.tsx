/** Building blocks shared by the inner pages. */
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, ChevronRight, Linkedin, type LucideIcon } from "lucide-react";
import { HeroIntro, Waves } from "@/components/HeroParts";
import SectionHeading from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import type { Course } from "@/data/courses";
import { brand, isTodo, known, office, type Fact, type Person } from "@/data/site-facts";
import { photoAlt, photoFile, photoWidth, type Photo } from "@/data/photos";
import { CONTENT_UPDATED, formatDate, lmsLinkProps } from "@/lib/links";

/** Yellow reminder for missing facts. Only ever shown on the dev server. */
export const TodoNote = ({ of }: { of: unknown }) =>
  import.meta.env.DEV && isTodo(of) ? (
    <span className="inline-block rounded bg-yellow-200 text-black text-sm px-2 py-0.5">TODO: {of.todo}</span>
  ) : null;

export interface Crumb {
  name: string;
  path: string;
}

export const Breadcrumbs = ({ parents = [], current }: { parents?: Crumb[]; current: string }) => (
  <nav aria-label="Breadcrumb" className="mb-6">
    <ol className="flex flex-wrap items-center justify-center gap-1 text-base text-primary-foreground/80">
      {[{ name: "Home", path: "/" }, ...parents].map((c) => (
        <li key={c.path} className="flex items-center gap-1">
          <Link to={c.path} className="py-2 hover:text-accent underline-offset-4 hover:underline">
            {c.name}
          </Link>
          <ChevronRight size={16} aria-hidden="true" />
        </li>
      ))}
      <li aria-current="page" className="py-2 text-primary-foreground">
        {current}
      </li>
    </ol>
  </nav>
);

interface PageHeroProps {
  title: ReactNode;
  lead: ReactNode;
  parents?: Crumb[];
  current: string;
  /** What visitors on this page are interested in; used to pre-fill WhatsApp messages. */
  interest?: string;
  children?: ReactNode;
}

/** Blue banner at the top of every inner page: breadcrumbs, the page's only H1, a summary and the main buttons. */
export const PageHero = ({ title, lead, parents, current, interest, children }: PageHeroProps) => (
  <section className="page-top hero-gradient relative overflow-hidden px-4 md:px-8 lg:px-16 pt-24 pb-24 md:pb-28" data-interest={interest}>
    <Waves />
    <div className="container relative mx-auto text-center px-0">
      <HeroIntro />
      <Breadcrumbs parents={parents} current={current} />
      <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4 max-w-4xl mx-auto">{title}</h1>
      <p className="text-primary-foreground/85 text-lg max-w-2xl mx-auto">{lead}</p>
      {children && <div className="mt-8 flex flex-wrap justify-center gap-4">{children}</div>}
    </div>
  </section>
);

interface SectionProps {
  title?: string;
  subtitle?: string;
  muted?: boolean;
  narrow?: boolean;
  id?: string;
  children: ReactNode;
}

export const Section = ({ title, subtitle, muted, narrow, id, children }: SectionProps) => (
  <section id={id} className={`sheet section-padding scroll-mt-16 ${muted ? "bg-muted" : "bg-background"}`}>
    <div className={`container mx-auto px-0 ${narrow ? "max-w-3xl" : ""}`}>
      {title && <SectionHeading title={title} subtitle={subtitle} />}
      {children}
    </div>
  </section>
);

/** Text with a photo beside it (under it on phones). The photo is only downloaded when it is near the screen. */
export const WithPhoto = ({ photo, children }: { photo: Photo; children: ReactNode }) => {
  const file = photoFile(photo);
  return (
    <div className="grid lg:grid-cols-2 gap-10 items-center">
      <div>{children}</div>
      <div className="reveal rounded-3xl overflow-hidden shadow-xl aspect-[8/5] bg-muted">
        <img
          src={`${file}.webp`}
          srcSet={`${file}-640.webp 640w, ${file}.webp ${photoWidth(photo)}w`}
          sizes="(min-width: 1024px) 40rem, 100vw"
          alt={photoAlt(photo)}
          width={1080}
          height={675}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
};

/** Two or three plain sentences that search engines and AI tools can quote. */
export const QuickAnswer = ({ children }: { children: ReactNode }) => (
  <div className="rounded-xl border-l-4 border-primary bg-muted p-6">
    <h2 className="font-heading font-semibold text-lg mb-2">Quick answer</h2>
    <p className="text-foreground/90 leading-relaxed">{children}</p>
  </div>
);

export const CheckList = ({ items }: { items: string[] }) => (
  <ul className="grid sm:grid-cols-2 gap-4">
    {items.map((item) => (
      <li key={item} className="reveal flex items-center gap-3 bg-card rounded-lg p-4 card-elevated">
        <CheckCircle className="text-primary shrink-0" size={20} aria-hidden="true" />
        <span className="font-medium">{item}</span>
      </li>
    ))}
  </ul>
);

export const Steps = ({ steps }: { steps: { title: string; desc: string }[] }) => (
  <ol className={`grid sm:grid-cols-2 gap-6 ${steps.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"}`}>
    {steps.map((s, i) => (
      <li key={s.title} className="reveal text-center">
        <span
          className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-3 font-heading font-bold text-lg"
          aria-hidden="true"
        >
          {String(i + 1).padStart(2, "0")}
        </span>
        <h3 className="font-heading font-semibold mb-1">{s.title}</h3>
        <p className="text-muted-foreground">{s.desc}</p>
      </li>
    ))}
  </ol>
);

interface LinkCardProps {
  to: string;
  icon: LucideIcon;
  title: string;
  desc: string;
  /** Visible link text; the item's name is added for screen readers and search engines. */
  action: string;
  /** A second link at the bottom of the card. */
  extra?: ReactNode;
}

export const LinkCard = ({ to, icon: Icon, title, desc, action, extra }: LinkCardProps) => (
  <div className="reveal">
    <div className="group relative h-full bg-card rounded-xl p-6 card-elevated flex flex-col has-[[data-card-link]:focus-visible]:ring-2 has-[[data-card-link]:focus-visible]:ring-primary">
      <span className="w-12 h-12 rounded-lg brand-gradient shadow-md flex items-center justify-center mb-4">
        <Icon className="text-white" size={24} aria-hidden="true" />
      </span>
      <h3 className="font-heading font-semibold text-lg mb-2">{title}</h3>
      <p className="text-muted-foreground flex-1">{desc}</p>
      {/* This link covers the whole card */}
      <Link
        to={to}
        data-card-link
        className="mt-4 inline-flex items-center gap-1 font-medium text-primary focus-visible:outline-none after:absolute after:inset-0 after:rounded-xl"
      >
        {action}
        <span className="sr-only">: {title}</span>
        <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
      </Link>
      {extra && <div className="relative z-10 mt-4">{extra}</div>}
    </div>
  </div>
);

/** Opens the learning platform, where the duration, fees and syllabus of every course are kept. */
export const CourseInfoButton = ({ name, variant = "outline" }: { name: string; variant?: "outline" | "default" }) => (
  <Button asChild variant={variant} className="w-full h-auto min-h-12 whitespace-normal text-center">
    <a {...lmsLinkProps}>
      View duration, fees &amp; syllabus<span className="sr-only"> of the {name} (opens in a new tab)</span>
    </a>
  </Button>
);

export const CourseCard = ({ course, title, action = "View course" }: { course: Course; title?: string; action?: string }) => (
  <LinkCard
    to={`/courses/${course.slug}`}
    icon={course.icon}
    title={title ?? course.title}
    desc={course.desc}
    action={action}
    extra={<CourseInfoButton name={`${course.short} course`} />}
  />
);

/** Facts as a table. Missing ones are left out on the live site. */
export const FactTable = ({ rows }: { rows: [label: string, value: Fact][] }) => {
  const shown = import.meta.env.DEV ? rows : rows.filter(([, v]) => known(v));
  if (!shown.length) return null;
  return (
    <dl className="rounded-xl border border-border divide-y divide-border mb-6">
      {shown.map(([label, value]) => (
        <div key={label} className="flex justify-between gap-4 px-5 py-3">
          <dt className="text-muted-foreground">{label}</dt>
          <dd className="font-medium text-right">{known(value) ?? <TodoNote of={value} />}</dd>
        </div>
      ))}
    </dl>
  );
};

/** Name, address and phone, written the same way everywhere. Must match the Google Business Profile. */
export const Nap = ({ className = "" }: { className?: string }) => (
  <address className={`not-italic leading-relaxed ${className}`}>
    <strong className="font-semibold">{brand.legalName}</strong>
    <br />
    {known(office.street) && (
      <>
        {known(office.street)}
        <br />
      </>
    )}
    <TodoNote of={office.street} /> <TodoNote of={office.postalCode} />
    {brand.city}, {brand.region}
    {known(office.postalCode) ? ` ${known(office.postalCode)}` : ""}, {brand.country}
    <br />
    <span className="text-sm">Plus code: {office.plusCode}</span>
    <br />
    {brand.phone}
  </address>
);

export const PersonCards = ({ people }: { people: Person[] }) => (
  <ul className="flex flex-wrap justify-center gap-6">
    {people.map((t) => (
      <li key={t.name} className="w-full max-w-sm bg-card rounded-2xl p-8 card-elevated text-center">
        <span className="w-24 h-24 mx-auto mb-5 rounded-full brand-gradient text-white font-heading text-3xl font-bold flex items-center justify-center shadow-md" aria-hidden="true">
          {t.name.split(" ").map((n) => n[0]).join("")}
        </span>
        <h3 className="font-heading font-semibold text-xl">{t.name}</h3>
        <p className="text-primary font-medium mt-1 mb-5">{t.role}</p>
        {t.experience && <p className="text-muted-foreground mb-5">{t.experience}</p>}
        <Button asChild variant="outline">
          <a href={t.linkedin} target="_blank" rel="noopener noreferrer">
            <Linkedin aria-hidden="true" /> LinkedIn<span className="sr-only"> profile of {t.name} (opens in a new tab)</span>
          </a>
        </Button>
      </li>
    ))}
  </ul>
);

export const Byline = ({ updated = CONTENT_UPDATED }: { updated?: string }) => (
  <p className="text-muted-foreground text-center pt-6 pb-16 px-4 border-t border-border">
    Written by the{" "}
    <Link to="/about" className="text-primary underline underline-offset-4">
      Aspireedge team
    </Link>
    , Bhubaneswar. Last updated: <time dateTime={updated}>{formatDate(updated)}</time>
  </p>
);

export const CompareTable = ({ title, columns, rows }: { title: string; columns: string[]; rows: string[][] }) => (
  <div className="overflow-x-auto rounded-xl border border-border" tabIndex={0} role="region" aria-label={title}>
    <table className="w-full text-left min-w-[640px]">
      <thead className="bg-muted">
        <tr>
          {columns.map((c, i) => (
            <th key={c || i} scope="col" className="p-4 font-heading font-semibold">
              {c || <span className="sr-only">Compare</span>}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([label, ...cells]) => (
          <tr key={label} className="border-t border-border align-top">
            <th scope="row" className="p-4 font-semibold">
              {label}
            </th>
            {cells.map((cell) => (
              <td key={cell} className="p-4 text-muted-foreground">
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
