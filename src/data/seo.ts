/**
 * SEO details for every page, in one place. Used by the browser (PageMeta) and at build time
 * (vite.config.ts), which writes a separate HTML file per page and the sitemap.
 * Adding a route in App.tsx? Add it here too, or the live site will answer 404 for it.
 */
export const SITE_URL = "https://aspireedgegroup.com";

export interface PageSeo {
  path: string;
  /** Short page name, used in breadcrumbs. */
  name: string;
  title: string;
  description: string;
  /** Sitemap priority, 0 to 1. */
  priority: number;
}

export const pages: PageSeo[] = [
  {
    path: "/",
    name: "Home",
    title: "Aspireedge Group | Technology, Learning & Marketing",
    description:
      "Aspireedge Group, Bhubaneswar: AI, data, software and web solutions, career-ready courses and internships, and digital marketing for businesses and learners.",
    priority: 1,
  },
  {
    path: "/about",
    name: "About",
    title: "About Aspireedge | EdTech & Technology Company, Bhubaneswar",
    description:
      "Aspireedge is an EdTech and technical services company in Bhubaneswar, Odisha. Read about our vision, our mission and our practical, skills-first approach.",
    priority: 0.8,
  },
  {
    path: "/courses",
    name: "Courses",
    title: "Aspireedge Courses | AI, Data Science, Full Stack & More",
    description:
      "Explore Aspireedge courses in AI & ML, data science, Python, full stack development, cybersecurity, cloud, digital marketing, UI/UX, AutoCAD and more.",
    priority: 0.9,
  },
  {
    path: "/internships",
    name: "Internships",
    title: "Aspireedge Internships | Real Projects & Mentorship",
    description:
      "Apply for Aspireedge internships in full stack, data science, AI & ML, digital marketing, UI/UX, cloud and cyber security, with real projects and mentorship.",
    priority: 0.9,
  },
  {
    path: "/services",
    name: "Technical Services",
    title: "Aspireedge Technical Services | AI, Data, Software & Web",
    description:
      "Aspireedge technical services: GenAI and agentic AI, data science, data engineering, software and cloud, website development, UI/UX design and e-commerce.",
    priority: 0.9,
  },
  {
    path: "/contact",
    name: "Contact Us",
    title: "Contact Aspireedge | Bhubaneswar, Odisha",
    description:
      "Contact Aspireedge in Bhubaneswar, Odisha about courses, internships or technical services. Call +91 7205729525 or email connect@aspireedgegroup.com.",
    priority: 0.8,
  },
  {
    path: "/privacy",
    name: "Privacy Policy",
    title: "Privacy Policy | Aspireedge",
    description: "How Aspireedge Private Limited collects, uses and protects the information you share through aspireedgegroup.com.",
    priority: 0.3,
  },
  {
    path: "/terms",
    name: "Terms & Conditions",
    title: "Terms & Conditions | Aspireedge",
    description: "The terms that apply when you use aspireedgegroup.com, operated by Aspireedge Private Limited, Bhubaneswar, Odisha, India.",
    priority: 0.3,
  },
];

export const notFoundSeo = { title: "Page not found | Aspireedge", description: "This page does not exist on the Aspireedge website." };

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
