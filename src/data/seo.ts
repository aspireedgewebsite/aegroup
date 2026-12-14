/**
 * SEO details for every page, in one place. Used at build time (scripts/postbuild.mjs) to write a complete
 * HTML file per page, the sharing images and the sitemaps, and in the browser (PageMeta) when moving between pages.
 * Adding a route in App.tsx? Add it here too, or the live site will answer 404 for it.
 * src/test/seo.test.ts checks title and description lengths and that nothing is duplicated.
 */
import { posts, publishedPosts, type Post } from "./blog";
import { courses, enrollSteps, type Course } from "./courses";
import { allFaqs, coreFaqs, courseFaqs, homeFaqs, serviceFaqs, workshopFaqs, type Faq } from "./faqs";
import { industries, industryPhoto } from "./industries";
import { internships } from "./internships";
import { services, type Service } from "./services";
import { brand, caseStudies, company, isTodo, known, office, socials, workshop } from "./site-facts";
import { embedUrl, readyVideos, thumbnail, videosFor, type Video } from "./videos";
import { CONTENT_UPDATED, SITE_URL } from "@/lib/links";

export { SITE_URL };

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
  /** Large text on the sharing image. */
  ogTitle: string;
  /** Pages above this one, after Home. */
  parents?: { name: string; path: string }[];
  noindex?: boolean;
  faqs?: Faq[];
  videos?: Video[];
  /** Extra structured data for this page. */
  schema?: () => object[];
}

const inRange = (s: string, min: number, max: number) => s.length >= min && s.length <= max;
/** The first title that is 50 to 60 characters long. */
const fitTitle = (...options: string[]) => options.find((t) => inRange(t, 50, 60)) ?? options[0];
/** Adds closing sentences until the description is 140 to 160 characters long. */
const fitDescription = (base: string, ...extras: string[]) => {
  for (let mask = 0; mask < 1 << extras.length; mask++) {
    const text = [base, ...extras.filter((_, i) => mask & (1 << i))].join(" ");
    if (inRange(text, 140, 160)) return text;
  }
  return base;
};

const ORG = { "@id": `${SITE_URL}/#organization` };
const LOCAL_ID = `${SITE_URL}/#local`;

const offerFor = (price: string, url: string) => ({
  "@type": "Offer", price, priceCurrency: "INR", url: SITE_URL + url,
});

/** No price or duration here: those are kept on the learning platform. */
const courseSchema = (c: Course) => ({
  "@type": "Course",
  "@id": `${SITE_URL}/courses/${c.slug}#course`,
  name: `${c.short} Course`,
  description: c.desc,
  url: `${SITE_URL}/courses/${c.slug}`,
  provider: ORG,
  teaches: c.topics.map(([name]) => name),
});

const serviceSchema = (s: Service) => ({
  "@type": "Service",
  "@id": `${SITE_URL}/services/${s.slug}#service`,
  name: s.title,
  serviceType: s.title,
  description: s.desc,
  url: `${SITE_URL}/services/${s.slug}`,
  provider: ORG,
  areaServed: brand.areaServed,
});

const itemList = (name: string, items: { name: string; path: string }[]) => ({
  "@type": "ItemList",
  name,
  itemListElement: items.map((i, n) => ({ "@type": "ListItem", position: n + 1, name: i.name, url: SITE_URL + i.path })),
});

const enrollHowTo = () => ({
  "@type": "HowTo",
  name: "How to enroll in an Aspireedge course",
  step: enrollSteps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.title, text: s.desc })),
});

const eventSchema = () => ({
  "@type": "Event",
  name: `${workshop.title}: Hands-on Live Workshop`,
  description: "A three-hour live online workshop where you build a working AI agent with an expert data scientist trainer.",
  startDate: workshop.start,
  endDate: workshop.end,
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
  location: { "@type": "VirtualLocation", url: SITE_URL + workshop.path },
  image: [SITE_URL + ogImage({ path: workshop.path })],
  organizer: { "@type": "Organization", name: brand.groupName, url: `${SITE_URL}/` },
  offers: offerFor(String(workshop.price), workshop.path),
});

const postSchema = (p: Post) => ({
  "@type": "BlogPosting",
  headline: p.title,
  description: p.description,
  datePublished: p.date,
  dateModified: p.updated,
  author: { "@type": "Organization", name: p.author, url: `${SITE_URL}/about` },
  publisher: ORG,
  image: SITE_URL + ogImage({ path: `/blog/${p.slug}` }),
  mainEntityOfPage: `${SITE_URL}/blog/${p.slug}`,
});

const courseExtras = [
  "Enroll online.", "Hands-on projects.", "Certificate on completion.", "Ask about fees and batches.", "Learn with Aspireedge.",
];
const base = { updated: CONTENT_UPDATED };
const inCourses = [{ name: "Courses", path: "/courses" }];
const inInternships = [{ name: "Internships", path: "/internships" }];
const inAbout = [{ name: "About", path: "/about" }];
const inServices = [{ name: "Technical Services", path: "/services" }];

export const pages: PageSeo[] = [
  {
    ...base, path: "/", name: "Home", component: "Index",
    // Requested wording. Longer than 60 characters, so Google may shorten the end.
    title: "Aspireedge | AI & Tech Courses, Internships & IT Services in Bhubaneswar",
    description:
      "Aspireedge in Bhubaneswar, Odisha offers AI, data, software and web services for businesses, AI and tech courses, and internships with certificates.",
    ogTitle: "Technology, Learning & Marketing Under One Group",
    faqs: homeFaqs,
    schema: () => [
      itemList("Aspireedge technical services", services.slice(0, 8).map((s) => ({ name: s.title, path: `/services/${s.slug}` }))),
      itemList("Aspireedge courses", courses.slice(0, 8).map((c) => ({ name: c.short, path: `/courses/${c.slug}` }))),
    ],
  },
  {
    ...base, path: "/about", name: "About", component: "About",
    title: "About Aspireedge | EdTech & Tech Company in Bhubaneswar",
    description:
      "Aspireedge Private Limited is an EdTech and technology services company in Bhubaneswar, Odisha. Read about our mission, what we do and how we teach.",
    ogTitle: "About Aspireedge",
  },
  {
    ...base, path: "/courses", name: "Courses", component: "Courses",
    title: "17 AI, Tech & Business Courses in Bhubaneswar | Aspireedge",
    description:
      "Compare 17 Aspireedge courses in Bhubaneswar and online: AI & ML, data science, full stack, MERN, cybersecurity, cloud, digital marketing, UI/UX and more.",
    ogTitle: "17 courses in AI, tech, business and design",
    schema: () => [
      itemList("Aspireedge courses", courses.map((c) => ({ name: c.title, path: `/courses/${c.slug}` }))),
      enrollHowTo(),
    ],
  },
  ...courses.map((c): PageSeo => ({
    ...base, path: `/courses/${c.slug}`, name: c.short, component: "CourseDetail", parents: inCourses,
    title: fitTitle(
      `${c.short} Course in Bhubaneswar & Online | Aspireedge`,
      `${c.short} Course in Bhubaneswar | Aspireedge`,
      `${c.short} Course | Aspireedge`,
    ),
    description: fitDescription(`Aspireedge ${c.short} course in Bhubaneswar & online: ${c.desc}`, ...courseExtras),
    ogTitle: `${c.short} Course`,
    faqs: courseFaqs(c),
    schema: () => [courseSchema(c)],
  })),
  {
    ...base, path: "/internships", name: "Internships", component: "Internships",
    title: "Internships with Certificate in Bhubaneswar | Aspireedge",
    description:
      "Apply for Aspireedge internships in full stack, data science, AI & ML, marketing, UI/UX, cloud and security: real projects, mentorship and a certificate.",
    ogTitle: "Internships with real projects and a certificate",
    faqs: [coreFaqs.internships, coreFaqs.placement],
    schema: () => [itemList("Aspireedge internships", internships.map((i) => ({ name: i.title, path: `/internships/${i.slug}` })))],
  },
  ...internships.map((i): PageSeo => ({
    ...base, path: `/internships/${i.slug}`, name: i.short, component: "InternshipDetail", parents: inInternships,
    title: fitTitle(
      `${i.short} Internship in Bhubaneswar & Online | Aspireedge`,
      `${i.short} Internship in Bhubaneswar | Aspireedge`,
      `${i.short} Internship | Aspireedge`,
    ),
    description: fitDescription(
      `${i.short} internship at Aspireedge, Bhubaneswar, with real projects, mentorship and a certificate.`,
      "Apply online.", "Remote and hybrid options.", "Placement assistance included.", "Build your portfolio.",
    ),
    ogTitle: `${i.short} Internship`,
    faqs: [coreFaqs.internships, coreFaqs.placement],
  })),
  {
    ...base, path: "/services", name: "Technical Services", component: "ITServices",
    title: "AI, Software & Web Services in Bhubaneswar | Aspireedge",
    description:
      "Aspireedge builds AI agents, data platforms, software, websites and online stores for businesses in Bhubaneswar, across Odisha and the rest of India.",
    ogTitle: "AI, data, software and web services",
    faqs: [coreFaqs.services],
    schema: () => [itemList("Aspireedge technical services", services.map((s) => ({ name: s.title, path: `/services/${s.slug}` })))],
  },
  ...services.map((s): PageSeo => ({
    ...base, path: `/services/${s.slug}`, name: s.short, component: "ServiceDetail", parents: inServices,
    title: fitTitle(
      `${s.short} Services in Bhubaneswar | Aspireedge`,
      `${s.short} Services in Bhubaneswar, Odisha | Aspireedge`,
      `${s.short} in Bhubaneswar | Aspireedge`,
    ),
    description: fitDescription(
      `${s.short} by Aspireedge, Bhubaneswar: ${s.desc}`,
      "Get a quote.", "Talk to our team.", "For businesses across Odisha.", "Plan, build and support.",
    ),
    ogTitle: s.title,
    faqs: serviceFaqs(s),
    schema: () => [serviceSchema(s)],
  })),
  {
    ...base, path: "/industries", name: "Industries", component: "Industries",
    title: "Software Products by Industry | Aspireedge, Bhubaneswar",
    description:
      "Aspireedge builds software products for medical and pharma, education, solar, travel, enterprises, AI and marketing. See what we can build for your field.",
    ogTitle: "Technology solutions by industry",
    schema: () => [itemList("Industries Aspireedge can help", industries.map((i) => ({ name: i.name, path: `/industries/${i.slug}` })))],
  },
  ...industries.map((i): PageSeo => ({
    ...base, path: `/industries/${i.slug}`, name: i.name, component: "IndustryDetail", parents: [{ name: "Industries", path: "/industries" }],
    title: i.seoTitle, description: i.seoDescription, ogTitle: i.heading,
  })),
  {
    ...base, path: "/products", name: "Product", component: "Products",
    title: "Aspireedge Product | Coming Soon from Bhubaneswar, India",
    description:
      "Aspireedge is building its own product in Bhubaneswar, Odisha, and it is coming soon. Ask us to tell you when it is ready, or see our services today.",
    ogTitle: "Our own product is coming soon",
  },
  {
    ...base, path: "/case-studies", name: "Case Studies", component: "CaseStudies", noindex: isTodo(caseStudies),
    title: "Case Studies | AI, Software & Web Projects | Aspireedge",
    description:
      "Aspireedge case studies: real AI, data, software and web projects from our team in Bhubaneswar, Odisha, with the problem, the solution and the result.",
    ogTitle: "Aspireedge case studies",
  },
  {
    ...base, path: "/leadership", name: "Leadership Team", component: "Leadership", noindex: isTodo(company.founder), parents: inAbout,
    title: "Aspireedge Leadership Team | Bhubaneswar, Odisha, India",
    description:
      "Meet the leadership team of Aspireedge Private Limited, an EdTech and technology services company in Bhubaneswar, Odisha, India, and see their experience.",
    ogTitle: "Aspireedge leadership team",
  },
  {
    ...base, path: "/certifications", name: "Certifications", component: "Certifications", parents: inAbout,
    title: "Aspireedge Certifications and Registrations | Bhubaneswar",
    description:
      "See the registrations, approvals and memberships of Aspireedge in Bhubaneswar, Odisha, why each one is needed and what it means for clients and learners.",
    ogTitle: "Aspireedge certifications and registrations",
  },
  {
    ...base, path: "/culture", name: "Our Culture", component: "Culture", parents: inAbout,
    title: "Our Culture | How We Work at Aspireedge, Bhubaneswar",
    description:
      "How Aspireedge works with learners, clients and each other in Bhubaneswar, Odisha: learning by doing, plain words, honest promises and room for everyone.",
    ogTitle: "Our culture at Aspireedge",
  },
  {
    ...base, path: "/thought-leadership", name: "Thought Leadership", component: "ThoughtLeadership", parents: inAbout,
    title: "Thought Leadership on AI, Data and Skills | Aspireedge",
    description:
      "Practical views from Aspireedge, Bhubaneswar: where to start with AI, why agents need limits, why good data comes first and why real projects matter most.",
    ogTitle: "How Aspireedge sees AI, data and skills",
  },
  {
    ...base, path: "/careers", name: "Career", component: "Careers",
    title: "Careers at Aspireedge | Jobs & Internships, Bhubaneswar",
    description:
      "Careers at Aspireedge in Bhubaneswar, Odisha: see open positions, send us your CV or start with an internship that includes real projects and a certificate.",
    ogTitle: "Careers at Aspireedge",
  },
  {
    ...base, path: workshop.path, name: "AI Agent Workshop", component: "Workshop",
    title: "AI Agent Workshop: Live, Hands-on, ₹99 | Aspireedge",
    description:
      "Build your first AI agent in a live 3-hour Aspireedge workshop on 16 January 2027. ₹99 includes code, templates, recording access and a certificate.",
    ogTitle: "Build Your First AI Agent from Scratch",
    faqs: workshopFaqs,
    schema: () => [eventSchema()],
  },
  {
    ...base, path: "/bhubaneswar", name: "Bhubaneswar", component: "Bhubaneswar",
    title: "AI, Data Science, Coding Courses in Bhubaneswar: Aspireedge",
    description:
      "Learn AI, data science, coding, cloud and design with Aspireedge in Bhubaneswar, Odisha. See all 17 courses, internships and how to contact our team.",
    ogTitle: "AI, data science and coding courses in Bhubaneswar",
    faqs: [coreFaqs.where, coreFaqs.bhubaneswar, coreFaqs.online],
  },
  {
    ...base, path: "/faq", name: "FAQ", component: "FaqPage",
    title: "Aspireedge FAQ | Services, Courses, Internships & Fees",
    description:
      "Answers to common questions about Aspireedge in Bhubaneswar: IT services, courses, internships and certificates, the AI Agent workshop and how to enroll.",
    ogTitle: "Questions about Aspireedge, answered",
    faqs: allFaqs,
    schema: () => [enrollHowTo()],
  },
  {
    ...base, path: "/contact", name: "Contact", component: "Contact",
    title: "Contact Aspireedge | Call or WhatsApp, Bhubaneswar",
    description:
      "Contact Aspireedge in Bhubaneswar, Odisha about IT services, courses, internships or the AI workshop. Call or WhatsApp +91 7205729525, or send a message.",
    ogTitle: "Contact Aspireedge",
    faqs: [coreFaqs.contact, coreFaqs.where],
  },
  {
    ...base, path: "/blog", name: "Blog", component: "Blog", noindex: publishedPosts.length === 0,
    title: "Aspireedge Blog | AI, Data & Career Guides from Odisha",
    description:
      "Plain-language guides from Aspireedge, Bhubaneswar on AI agents, data science, full stack development, internships and building a technology career.",
    ogTitle: "Guides on AI, data and tech careers",
  },
  ...posts.map((p): PageSeo => ({
    path: `/blog/${p.slug}`, name: p.title, component: "BlogPost", updated: p.updated, noindex: p.draft,
    parents: [{ name: "Blog", path: "/blog" }],
    title: p.seoTitle, description: p.description, ogTitle: p.title,
    schema: () => [postSchema(p)],
  })),
  {
    ...base, path: "/videos", name: "Videos", component: "Videos", noindex: readyVideos.length === 0, videos: readyVideos,
    title: "Aspireedge Videos | AI Workshops and Course Previews",
    description:
      "Watch Aspireedge videos: AI Agent workshop previews, course introductions and short lessons from our team in Bhubaneswar, Odisha, with full transcripts.",
    ogTitle: "Aspireedge videos",
  },
  {
    ...base, path: "/privacy", name: "Privacy Policy", component: "Privacy",
    title: "Privacy Policy | Aspireedge Private Limited, Bhubaneswar",
    description:
      "How Aspireedge Private Limited, Bhubaneswar, collects, uses and protects the information you share through aspireedgegroup.com, and how to contact us.",
    ogTitle: "Privacy Policy",
  },
  {
    ...base, path: "/terms", name: "Terms & Conditions", component: "Terms",
    title: "Terms & Conditions | Aspireedge Private Limited, Odisha",
    description:
      "The terms that apply when you use aspireedgegroup.com, operated by Aspireedge Private Limited, Bhubaneswar, Odisha, India, including services and courses.",
    ogTitle: "Terms & Conditions",
  },
  {
    ...base, path: "/thank-you", name: "Thank you", component: "ThankYou", noindex: true,
    title: "Thank You for Contacting Aspireedge | What Happens Next",
    description:
      "Thank you for contacting Aspireedge in Bhubaneswar, Odisha. We have received your message. See what happens next and explore our courses and workshop.",
    ogTitle: "Thank you",
  },
];

export const notFoundPage: PageSeo = {
  ...base, path: "/404", name: "Page not found", component: "NotFound", noindex: true,
  title: "Page not found | Aspireedge",
  description: "This page does not exist on the Aspireedge website.",
  ogTitle: "Page not found",
};

const cleanPath = (pathname: string) => pathname.replace(/\/+$/, "") || "/";
export const getPage = (pathname: string) => pages.find((p) => p.path === cleanPath(pathname)) ?? notFoundPage;

/** Address of a page's 1200×630 sharing image, made by scripts/og-images.mjs. */
export const ogImage = (page: { path: string }) => `/og/aspireedge${page.path === "/" ? "" : page.path.replace(/\//g, "-")}.png`;

/** Images belonging to a page, for the image sitemap. */
export const pageImages = (page: PageSeo) => [
  ogImage(page),
  ...(page.component === "IndustryDetail" ? [industryPhoto(page.path.split("/").pop()!)] : []),
  ...(page.path === "/" ? ["/images/aspireedge-logo.png", "/icons/aspireedge-icon-512.png"] : []),
];

const address = () => ({
  "@type": "PostalAddress",
  streetAddress: known(office.street),
  addressLocality: brand.city,
  addressRegion: brand.region,
  postalCode: known(office.postalCode),
  addressCountry: "IN",
});

const organization = () => ({
  "@type": "Organization",
  ...ORG,
  name: brand.groupName,
  alternateName: brand.alternateNames,
  legalName: brand.legalName,
  description: brand.description,
  url: `${SITE_URL}/`,
  logo: { "@type": "ImageObject", url: `${SITE_URL}/icons/aspireedge-icon-512.png`, width: 512, height: 512 },
  image: `${SITE_URL}/images/aspireedge-logo.png`,
  email: brand.email,
  telephone: brand.phoneE164,
  address: address(),
  areaServed: brand.areaServed,
  knowsAbout: brand.knowsAbout,
  sameAs: [...Object.values(socials), office.googleProfileUrl].map(known).filter(Boolean),
  foundingDate: known(company.foundingDate),
  founder: known(company.founder) && { "@type": "Person", name: known(company.founder)!.name, jobTitle: known(company.founder)!.role, sameAs: known(company.founder)!.linkedin },
  numberOfEmployees: known(company.numberOfEmployees) && {
    "@type": "QuantitativeValue", minValue: known(company.numberOfEmployees),
  },
});

const localBusiness = () => {
  const latitude = known(office.latitude);
  const longitude = known(office.longitude);
  return {
    "@type": ["EducationalOrganization", "LocalBusiness"],
    "@id": LOCAL_ID,
    name: brand.legalName,
    parentOrganization: ORG,
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/images/aspireedge-logo.png`,
    telephone: brand.phoneE164,
    email: brand.email,
    address: address(),
    areaServed: brand.areaServed,
    geo: latitude && longitude ? { "@type": "GeoCoordinates", latitude, longitude } : undefined,
    openingHours: known(office.openingHours),
    hasMap: known(office.googleProfileUrl),
  };
};

const videoSchema = (v: Video) => ({
  "@type": "VideoObject",
  name: v.title,
  description: v.description,
  thumbnailUrl: thumbnail(v),
  uploadDate: known(v.uploadDate),
  duration: known(v.duration),
  embedUrl: embedUrl(v),
  contentUrl: `https://www.youtube.com/watch?v=${known(v.youtubeId)}`,
  transcript: known(v.transcript),
});

/** Structured data that tells search engines and AI tools who Aspireedge is and what this page contains. */
export const structuredData = (page: PageSeo) => {
  const url = SITE_URL + page.path;
  const crumbs = [{ name: "Home", path: "/" }, ...(page.parents ?? []), { name: page.name, path: page.path }];
  const isPost = page.component === "BlogPost";
  const graph: object[] = [
    organization(),
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: brand.name,
      alternateName: brand.alternateNames,
      url: `${SITE_URL}/`,
      publisher: ORG,
    },
    {
      "@type": page.path === "/about" ? "AboutPage" : page.path === "/contact" ? "ContactPage" : "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: page.title,
      description: page.description,
      inLanguage: "en-IN",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: ORG,
      dateModified: isPost ? undefined : page.updated,
    },
  ];
  if (["/", "/about", "/contact", "/bhubaneswar"].includes(page.path)) graph.push(localBusiness());
  if (page.path !== "/")
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: SITE_URL + c.path })),
    });
  if (page.faqs?.length)
    graph.push({
      "@type": "FAQPage",
      mainEntity: page.faqs.map((f) => ({
        "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  graph.push(...(page.schema?.() ?? []));
  graph.push(...(page.videos ?? videosFor(page.path)).map(videoSchema));
  return { "@context": "https://schema.org", "@graph": graph };
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** All search and sharing tags for a page, as HTML. data-seo marks them so PageMeta can swap them later. */
export const renderHead = (page: PageSeo) => {
  const url = SITE_URL + page.path;
  const image = SITE_URL + ogImage(page);
  const meta = (key: "name" | "property", name: string, content: string) =>
    `<meta data-seo ${key}="${name}" content="${esc(content)}">`;
  const known404 = page === notFoundPage;
  return [
    `<title data-seo>${esc(page.title)}</title>`,
    meta("name", "description", page.description),
    meta("name", "robots", page.noindex ? "noindex, follow" : "index, follow, max-image-preview:large"),
    known404 ? "" : `<link data-seo rel="canonical" href="${url}">`,
    meta("property", "og:type", page.component === "BlogPost" ? "article" : "website"),
    meta("property", "og:site_name", brand.groupName),
    meta("property", "og:locale", "en_IN"),
    meta("property", "og:url", url),
    meta("property", "og:title", page.title),
    meta("property", "og:description", page.description),
    meta("property", "og:image", image),
    meta("property", "og:image:width", "1200"),
    meta("property", "og:image:height", "630"),
    meta("property", "og:image:alt", `${page.ogTitle} | ${brand.name}, ${brand.city}`),
    meta("name", "twitter:card", "summary_large_image"),
    meta("name", "twitter:title", page.title),
    meta("name", "twitter:description", page.description),
    meta("name", "twitter:image", image),
    known404
      ? ""
      : `<script data-seo id="structured-data" type="application/ld+json">${JSON.stringify(structuredData(page)).replace(/</g, "\\u003c")}</script>`,
  ]
    .filter(Boolean)
    .join("\n    ");
};
