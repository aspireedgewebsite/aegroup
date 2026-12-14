/**
 * SEO details for every page, in one place. Used at build time (scripts/postbuild.mjs) to write a complete
 * HTML file per page and the sitemaps, and in the browser (PageMeta) when moving between pages.
 * Adding a route in App.tsx? Add it here too, or the live site will answer 404 for it.
 */
export const SITE_URL = "https://aspireedgegroup.com";

export interface PageSeo {
  path: string;
  /** Short page name, used in breadcrumbs. */
  name: string;
  title: string;
  description: string;
  /** File name in src/pages. */
  component: string;
  /** Date of the last content change, shown to visitors and used in the sitemap. */
  updated: string;
  noindex?: boolean;
  images?: string[];
  videos?: { title: string; description: string; thumbnailUrl: string; embedUrl: string; uploadDate: string }[];
}

export const pages: PageSeo[] = [
  {
    path: "/",
    name: "Home",
    title: "Aspireedge Group | Technology, Learning & Marketing",
    description:
      "Aspireedge Group, Bhubaneswar: AI, data, software and web solutions, career-ready courses and internships, and digital marketing for businesses and learners.",
    component: "Index",
    updated: "2026-12-14",
  },
  {
    path: "/about",
    name: "About",
    title: "About Aspireedge | EdTech & Technology Company, Bhubaneswar",
    description:
      "Aspireedge is an EdTech and technical services company in Bhubaneswar, Odisha. Read about our vision, our mission and our practical, skills-first approach.",
    component: "About",
    updated: "2026-12-14",
  },
  {
    path: "/courses",
    name: "Courses",
    title: "Aspireedge Courses | AI, Data Science, Full Stack & More",
    description:
      "Explore Aspireedge courses in AI & ML, data science, Python, full stack development, cybersecurity, cloud, digital marketing, UI/UX, AutoCAD and more.",
    component: "Courses",
    updated: "2026-12-14",
  },
  {
    path: "/internships",
    name: "Internships",
    title: "Aspireedge Internships | Real Projects & Mentorship",
    description:
      "Apply for Aspireedge internships in full stack, data science, AI & ML, digital marketing, UI/UX, cloud and cyber security, with real projects and mentorship.",
    component: "Internships",
    updated: "2026-12-14",
  },
  {
    path: "/services",
    name: "Technical Services",
    title: "Aspireedge Technical Services | AI, Data, Software & Web",
    description:
      "Aspireedge technical services: GenAI and agentic AI, data science, data engineering, software and cloud, website development, UI/UX design and e-commerce.",
    component: "ITServices",
    updated: "2026-12-14",
  },
  {
    path: "/contact",
    name: "Contact Us",
    title: "Contact Aspireedge | Bhubaneswar, Odisha",
    description:
      "Contact Aspireedge in Bhubaneswar, Odisha about courses, internships or technical services. Call +91 7205729525 or email connect@aspireedgegroup.com.",
    component: "Contact",
    updated: "2026-12-14",
  },
  {
    path: "/privacy",
    name: "Privacy Policy",
    title: "Privacy Policy | Aspireedge",
    description: "How Aspireedge Private Limited collects, uses and protects the information you share through aspireedgegroup.com.",
    component: "Privacy",
    updated: "2026-12-14",
  },
  {
    path: "/terms",
    name: "Terms & Conditions",
    title: "Terms & Conditions | Aspireedge",
    description: "The terms that apply when you use aspireedgegroup.com, operated by Aspireedge Private Limited, Bhubaneswar, Odisha, India.",
    component: "Terms",
    updated: "2026-12-14",
  },
];

export const notFoundPage: PageSeo = {
  path: "/404",
  name: "Page not found",
  title: "Page not found | Aspireedge",
  description: "This page does not exist on the Aspireedge website.",
  component: "NotFound",
  updated: "2026-12-14",
  noindex: true,
};

export const getPage = (pathname: string) =>
  pages.find((p) => p.path === (pathname.replace(/\/+$/, "") || "/")) ?? notFoundPage;

/** Structured data that tells search engines who Aspireedge is and how the pages relate. */
export const structuredData = (page: PageSeo) => {
  const graph: object[] = [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Aspireedge Group",
      alternateName: ["Aspireedge", "Aspire Edge"],
      legalName: "Aspireedge Private Limited",
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/aspireedge-logo.png`,
      email: "connect@aspireedgegroup.com",
      telephone: "+917205729525",
      address: { "@type": "PostalAddress", addressLocality: "Bhubaneswar", addressRegion: "Odisha", addressCountry: "IN" },
      sameAs: [
        "https://www.linkedin.com/company/aspireedgeprivatelimited/",
        "https://www.instagram.com/aspireedgegroup",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Aspireedge",
      alternateName: "Aspireedge Group",
      url: `${SITE_URL}/`,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ];
  if (page.path !== "/") {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: page.name, item: SITE_URL + page.path },
      ],
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** All search and sharing tags for a page, as HTML. data-seo marks them so PageMeta can swap them later. */
export const renderHead = (page: PageSeo) => {
  const url = SITE_URL + page.path;
  const meta = (key: "name" | "property", name: string, content: string) =>
    `<meta data-seo ${key}="${name}" content="${esc(content)}">`;
  return [
    `<title data-seo>${esc(page.title)}</title>`,
    meta("name", "description", page.description),
    meta("name", "robots", page.noindex ? "noindex, follow" : "index, follow, max-image-preview:large"),
    page === notFoundPage ? "" : `<link data-seo rel="canonical" href="${url}">`,
    meta("property", "og:type", "website"),
    meta("property", "og:site_name", "Aspireedge Group"),
    meta("property", "og:locale", "en_IN"),
    meta("property", "og:url", url),
    meta("property", "og:title", page.title),
    meta("property", "og:description", page.description),
    meta("property", "og:image", `${SITE_URL}/og-image.png`),
    meta("property", "og:image:width", "1200"),
    meta("property", "og:image:height", "630"),
    meta("name", "twitter:card", "summary_large_image"),
    meta("name", "twitter:title", page.title),
    meta("name", "twitter:description", page.description),
    meta("name", "twitter:image", `${SITE_URL}/og-image.png`),
    `<script data-seo id="structured-data" type="application/ld+json">${JSON.stringify(structuredData(page)).replace(/</g, "\\u003c")}</script>`,
  ].join("\n    ");
};
