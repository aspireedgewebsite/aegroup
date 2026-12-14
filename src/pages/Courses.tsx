import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { Byline, CompareTable, LinkCard, PageHero, Section, Steps } from "@/components/PageParts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { comparisons, courseCategories, courses, enrollSteps } from "@/data/courses";
import { lmsLinkProps } from "@/lib/links";

const Courses = () => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  // The 404 page's search box sends people here with ?q=
  useEffect(() => setQuery(new URLSearchParams(location.search).get("q") ?? ""), []);

  const q = query.trim().toLowerCase();
  const shown = courses.filter(
    (c) =>
      (category === "All" || c.category === category) &&
      (!q || `${c.title} ${c.short} ${c.desc} ${c.category} ${c.topics.flat().join(" ")}`.toLowerCase().includes(q)),
  );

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
          <div className="flex flex-wrap justify-center gap-3" role="group" aria-label="Filter by category">
            {["All", ...courseCategories].map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
                className={`h-12 px-5 rounded-full border font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  category === c ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border hover:border-primary"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <p role="status" className="text-center text-muted-foreground">
            {shown.length === courses.length ? `Showing all ${courses.length} courses` : `Showing ${shown.length} of ${courses.length} courses`}
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {shown.map((c) => (
            <LinkCard key={c.slug} to={`/courses/${c.slug}`} icon={c.icon} title={c.title} desc={c.desc} action="View course" />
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
