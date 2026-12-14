import { useEffect, useRef, useState } from "react";
import { Search } from "lucide-react";
import { Byline, CompareTable, CourseCard, PageHero, Section, Steps } from "@/components/PageParts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { comparisons, courseTabs, courses, enrollSteps } from "@/data/courses";
import { lmsLinkProps } from "@/lib/links";
import { EASE, motionOff, useBrowserLayoutEffect } from "@/lib/motion";

const Courses = () => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  // The 404 page's search box sends people here with ?q=
  useEffect(() => setQuery(new URLSearchParams(location.search).get("q") ?? ""), []);

  const q = query.trim().toLowerCase();
  const shown = courses.filter(
    (c) =>
      courseTabs.find((t) => t.name === category)!.has(c) &&
      (!q || `${c.title} ${c.short} ${c.desc} ${c.category} ${c.topics.flat().join(" ")}`.toLowerCase().includes(q)),
  );

  const tabs = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLSpanElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const places = useRef(new Map<string, { x: number; y: number }>());

  // The underline slides to the chosen tab
  useEffect(() => {
    const place = () => {
      const tab = tabs.current?.querySelector<HTMLElement>('[aria-pressed="true"]');
      if (tab && line.current) line.current.style.transform = `translateX(${tab.offsetLeft}px) scaleX(${tab.offsetWidth / 100})`;
    };
    place();
    document.fonts?.ready.then(place);
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [category]);

  // Cards that stay slide to their new place; cards that were not there fade in
  const shownKey = shown.map((c) => c.slug).join();
  useBrowserLayoutEffect(() => {
    const before = places.current;
    const now = new Map<string, { x: number; y: number }>();
    const cards = [...(grid.current?.children ?? [])] as HTMLElement[];
    cards.forEach((el) => now.set(el.dataset.slug!, { x: el.offsetLeft, y: el.offsetTop }));
    places.current = now;
    if (!before.size || motionOff()) return;
    cards.forEach((el) => {
      // It may still be waiting to be scrolled to, from before the filter changed
      el.querySelector(".motion-wait")?.classList.remove("motion-wait");
      const a = before.get(el.dataset.slug!);
      const b = now.get(el.dataset.slug!)!;
      if (a && a.x === b.x && a.y === b.y) return;
      el.animate(
        a
          ? [{ transform: `translate(${a.x - b.x}px, ${a.y - b.y}px)` }, { transform: "none" }]
          : [{ opacity: 0, transform: "scale(0.96)" }, { opacity: 1, transform: "none" }],
        { duration: 350, easing: EASE },
      );
    });
  }, [shownKey]);

  return (
    <>
      <PageHero
        title="Aspireedge Courses in Bhubaneswar & Online"
        lead="Industry-aligned courses in AI, data, software, business and design for students, freshers and working professionals."
        current="Courses"
        interest="your courses"
      >
        <Button asChild variant="hero" size="lg">
          <a {...lmsLinkProps} data-track="enroll_click" data-label="Courses page">
            Enroll on the learning platform
          </a>
        </Button>
        <Button asChild variant="hero-outline" size="lg">
          <a href="#all-courses">Compare courses</a>
        </Button>
      </PageHero>

      <Section id="all-courses" title="Our Courses" subtitle={`${courses.length} industry-aligned courses across technology, business and engineering.`}>
        <div className="mb-10 space-y-5">
          <div className="relative max-w-xl mx-auto">
            <Search size={20} aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              aria-label="Search courses"
              placeholder="Search courses, e.g. Python or design"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-12 pl-12 text-base md:text-base"
            />
          </div>
          <div className="overflow-x-auto no-scrollbar">
            <div ref={tabs} role="group" aria-label="Filter by category" className="relative flex w-max mx-auto border-b border-border">
              {courseTabs.map(({ name }) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={category === name}
                  onClick={() => setCategory(name)}
                  className={`h-12 px-4 md:px-5 font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary rounded-t-md ${
                    category === name ? "text-primary" : "text-foreground/80 hover:text-primary"
                  }`}
                >
                  {name}
                </button>
              ))}
              <span
                ref={line}
                aria-hidden="true"
                className="absolute left-0 bottom-0 h-[3px] w-[100px] origin-left scale-x-0 bg-primary transition-transform duration-300 motion-reduce:transition-none"
              />
            </div>
          </div>
          <p role="status" className="text-center text-muted-foreground">
            {shown.length === courses.length ? `Showing all ${courses.length} courses` : `Showing ${shown.length} of ${courses.length} courses`}
          </p>
        </div>
        <div ref={grid} className="relative grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {shown.map((c) => (
            <div key={c.slug} data-slug={c.slug} className="[&>*]:h-full">
              <CourseCard course={c} />
            </div>
          ))}
        </div>
        {!shown.length && (
          <p className="text-center">
            No course matches that search.{" "}
            <button
              type="button"
              className="text-primary underline underline-offset-4 min-h-12"
              onClick={() => {
                setQuery("");
                setCategory("All");
              }}
            >
              Show all courses
            </button>
          </p>
        )}
      </Section>

      <Section title="How to Enroll in an Aspireedge Course" subtitle="Your journey from registration to certification." muted>
        <Steps steps={enrollSteps} />
      </Section>

      {comparisons.map((t) => (
        <Section key={t.title} title={t.title}>
          <CompareTable {...t} />
        </Section>
      ))}
      <Byline />
    </>
  );
};

export default Courses;
