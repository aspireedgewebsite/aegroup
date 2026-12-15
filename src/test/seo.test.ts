import { describe, expect, it } from "vitest";
import { posts, publishedPosts } from "@/data/blog";
import { courseTabs, courses } from "@/data/courses";
import { allFaqs, countWords, courseFaqs, serviceFaqs, workshopFaqs } from "@/data/faqs";
import { industries } from "@/data/industries";
import { internships } from "@/data/internships";
import { menu } from "@/data/navigation";
import { pages, renderHead, structuredData } from "@/data/seo";
import { services } from "@/data/services";
import { internshipFacts } from "@/data/site-facts";
import { readyVideos } from "@/data/videos";
import { SHOW_BLOG, SHOW_VIDEOS } from "@/lib/links";

const duplicates = (items: string[]) => items.filter((x, i) => items.indexOf(x) !== i);

describe("page titles and descriptions", () => {
  it("has titles of 50 to 60 characters (the homepage title is a fixed, longer wording)", () => {
    const wrong = pages.filter((p) => p.path !== "/" && (p.title.length < 50 || p.title.length > 60));
    expect(wrong.map((p) => `${p.path}: ${p.title.length} ${p.title}`)).toEqual([]);
  });
  it("has descriptions of 140 to 160 characters", () => {
    const wrong = pages.filter((p) => p.description.length < 140 || p.description.length > 160);
    expect(wrong.map((p) => `${p.path}: ${p.description.length} ${p.description}`)).toEqual([]);
  });
  it("never repeats a path, title or description", () => {
    for (const key of ["path", "title", "description"] as const) expect(duplicates(pages.map((p) => p[key]))).toEqual([]);
  });
});

describe("content", () => {
  it("answers every question in 40 to 60 words", () => {
    const faqs = [...allFaqs, ...workshopFaqs, ...courses.flatMap(courseFaqs), ...services.flatMap(serviceFaqs)];
    const wrong = faqs.filter((f) => countWords(f.a) < 40 || countWords(f.a) > 60);
    expect(wrong.map((f) => `${countWords(f.a)} words: ${f.q}`)).toEqual([]);
  });
  it("only links to pages that exist", () => {
    const has = (path: string) => pages.some((p) => p.path === path);
    const links = [
      ...courses.flatMap((c) => [...c.related.map((r) => `/courses/${r}`), c.internship && `/internships/${c.internship}`, c.service && `/services/${c.service}`]),
      ...internships.flatMap((i) => [...i.courses.map((r) => `/courses/${r}`), `/services/${i.service}`]),
      ...services.flatMap((s) => [...s.related.map((r) => `/services/${r}`), `/courses/${s.course}`, `/internships/${s.internship}`]),
      ...industries.flatMap((i) => i.solutions.map(([s]) => `/services/${s}`)),
      ...menu.flatMap((m) => ("to" in m ? [m.to] : [...m.items.map((i) => i.to), m.feature.to])).filter((l) => l?.startsWith("/")),
      ...posts.flatMap((p) => p.courses.map((r) => `/courses/${r}`)),
    ].filter(Boolean) as string[];
    expect(links.filter((l) => !has(l))).toEqual([]);
  });
  it("lists every industry in the header menu", () => {
    const group = menu.find((m) => m.label === "Industries");
    const inMenu = group && "items" in group ? group.items.map((i) => i.to) : [];
    expect(inMenu).toEqual(industries.map((i) => `/industries/${i.slug}`));
  });
  it("puts every course under a tab", () => {
    expect(courses.filter((c) => !courseTabs.some((t) => t.name !== "All" && t.has(c))).map((c) => c.slug)).toEqual([]);
  });
  it("has a facts entry for every internship", () => {
    expect(Object.keys(internshipFacts).sort()).toEqual(internships.map((i) => i.slug).sort());
  });
  it("links every blog post to at least two courses", () => {
    expect(posts.filter((p) => p.courses.length < 2).map((p) => p.slug)).toEqual([]);
  });
  it("shows the Blog and Videos links exactly when there is something to see (src/lib/links.ts)", () => {
    expect(SHOW_BLOG).toBe(publishedPosts.length > 0);
    expect(SHOW_VIDEOS).toBe(readyVideos.length > 0);
  });
});

describe("structured data", () => {
  it("never contains a TODO", () => {
    expect(pages.filter((p) => /todo/i.test(JSON.stringify(structuredData(p)) + renderHead(p))).map((p) => p.path)).toEqual([]);
  });
});
