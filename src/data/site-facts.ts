/**
 * Facts about Aspireedge, in one place.
 *
 * Anything marked todo("...") is NOT known yet. To fill one in, replace the whole todo(...) with the real value.
 * - On the live site, missing facts are simply left out (visitors never see "TODO").
 * - On the dev server (npm run dev) they show as yellow TODO labels where they will appear.
 * - Every build lists what is left in reports/todo.md.
 * Never put guesses, sample reviews or made-up numbers here.
 */
export interface Todo {
  todo: string;
}
export type Fact<T = string> = T | Todo;

const todo = (what: string): Todo => ({ todo: what });

export const isTodo = (v: unknown): v is Todo => typeof v === "object" && v !== null && "todo" in v;
/** The value, or undefined while it is still a TODO. */
export const known = <T>(v: Fact<T>): T | undefined => (isTodo(v) ? undefined : (v as T));

export const brand = {
  name: "Aspireedge",
  groupName: "Aspireedge Group",
  legalName: "Aspireedge Private Limited",
  alternateNames: ["Aspireedge", "Aspire Edge", "AspireEdge", "Aspireedge Group"],
  email: "connect@aspireedgegroup.com",
  phone: "+91 7205729525",
  phoneE164: "+917205729525",
  whatsapp: "917205729525",
  city: "Bhubaneswar",
  region: "Odisha",
  country: "India",
  /** Used word for word on the homepage, the About page and in llms.txt. */
  description:
    "Aspireedge (Aspireedge Private Limited) is an EdTech and technology services company based in Bhubaneswar, Odisha, India. It offers industry-aligned courses, internships with certification and placement assistance, and AI, data, software and web development services for businesses.",
  areaServed: ["Bhubaneswar", "Odisha", "India"],
  knowsAbout: [
    "Artificial Intelligence", "Agentic AI", "Machine Learning", "Data Science",
    "Full Stack Development", "Cybersecurity", "Cloud Computing",
  ],
};

export const company = {
  foundingDate: "2025-08-13" as Fact,
  founder: { name: "Abhilash Prasad Sahoo", role: "Founder" } as Fact<{ name: string; role: string }>,
  numberOfEmployees: todo("Number of employees, as a number in quotes") as Fact,
};

/** Must match the Google Business Profile exactly. */
export const office = {
  street:
    "2nd Floor, Tower-A, Odisha Startup Incubation Centre (O-Hub), SEZ Road, Chandaka Industrial Estate, Patharagadia" as Fact,
  postalCode: "751024" as Fact,
  plusCode: "9R32+P44 Bhubaneswar",
  latitude: 20.35401 as Fact<number>,
  longitude: 85.80033 as Fact<number>,
  /** For search engines. Change hoursText with it. */
  openingHours: ["Mo-Fr 09:00-18:00"] as Fact<string[]>,
  hoursText: "Monday - Friday, 9:00 AM - 6:00 PM (closed Saturday & Sunday)",
  googleProfileUrl: todo("Google Business Profile link (Share button on the profile)") as Fact,
  googleReviewUrl: todo("Google review link (Ask for reviews button on the profile)") as Fact,
  mapEmbedUrl: "https://www.google.com/maps?q=20.35401,85.80033&z=17&output=embed" as Fact,
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=20.35401,85.80033" as Fact,
};

/** Icons with a TODO link are hidden on the live site. */
export const socials = {
  linkedin: "https://www.linkedin.com/company/aspireedgeprivatelimited/" as Fact,
  instagram: "https://www.instagram.com/aspireedgegroup" as Fact,
  facebook: todo("Facebook page link") as Fact,
  x: todo("X (Twitter) profile link") as Fact,
  youtube: todo("YouTube channel link") as Fact,
};

export interface Trainer {
  name: string;
  role: string;
  experience: string;
  linkedin: string;
}
/** Add one entry per trainer, with their permission. */
export const trainers = todo(
  "Trainer bios: name, role, experience and LinkedIn link for each trainer",
) as Fact<Trainer[]>;

/** Founders, directors and managers, shown on /leadership. Same format as the trainers. */
export const leaders = todo("Leadership team: name, role, experience and LinkedIn link for each leader") as Fact<Trainer[]>;

export interface CaseStudy {
  client: string;
  title: string;
  problem: string;
  solution: string;
  result: string;
}
/** Shown on /case-studies. Real projects only, with the client's permission. */
export const caseStudies = todo("Case studies: client, title, problem, solution and result, with the client's permission") as Fact<CaseStudy[]>;

export interface Opening {
  title: string;
  type: string;
  place: string;
  summary: string;
}
/** Shown on /careers. Remove a job here when it is filled. */
export const openings = todo("Open jobs, if there are any: title, type (such as full time), place and a short summary") as Fact<Opening[]>;

export const teamLife = todo("Our Culture page: what a working day is like, team photos and events") as Fact;
export const moreProducts = todo("Product page: the name, purpose and launch date of our own product, when it can be announced") as Fact;

export interface Testimonial {
  quote: string;
  name: string;
  detail: string;
}
export const trust = {
  testimonials: todo("Real testimonials: quote, name and course, with permission") as Fact<Testimonial[]>,
  placementStories: todo("Real placement stories: quote, name and role, with permission") as Fact<Testimonial[]>,
  certificateImage: todo("Sample certificate image: save it in public/images/ and put its path here") as Fact,
  lmsScreenshots: todo("LMS screenshots: save them in public/images/ and list their paths here") as Fact<string[]>,
  partners: todo("Partner colleges and companies: name and logo path, with permission") as Fact<
    { name: string; logo: string }[]
  >,
  studentColleges: todo("Colleges in and around Bhubaneswar that our students come from") as Fact<string[]>,
  instagramReels: todo("Instagram reels for the Follow us block: link, title and thumbnail path") as Fact<
    { url: string; title: string; image: string }[]
  >,
};

export interface InternshipFacts {
  duration: Fact;
  mode: Fact;
  eligibility: Fact;
  stipend: Fact;
}
const internshipTodo = (name: string): InternshipFacts => ({
  duration: todo(`${name} internship: duration`),
  mode: todo(`${name} internship: exact mode (remote / hybrid)`),
  eligibility: todo(`${name} internship: eligibility`),
  stipend: todo(`${name} internship: stipend or fee`),
});
/** Keyed by the internship slug in src/data/internships.ts. */
export const internshipFacts: Record<string, InternshipFacts> = {
  "full-stack-development": internshipTodo("Full Stack"),
  "data-science": internshipTodo("Data Science"),
  "ai-ml": internshipTodo("AI & ML"),
  "digital-marketing": internshipTodo("Digital Marketing"),
  "ui-ux-design": internshipTodo("UI/UX Design"),
  "cloud-devops": internshipTodo("Cloud & DevOps"),
  "cyber-security": internshipTodo("Cyber Security"),
};

export const workshop = {
  path: "/workshops/build-your-first-ai-agent",
  title: "Build Your First AI Agent from Scratch",
  start: "2027-01-16T15:00:00+05:30",
  end: "2027-01-16T18:00:00+05:30",
  dateText: "Saturday, 16 January 2027",
  timeText: "3:00-6:00 PM IST",
  venue: "Live on Zoom / Google Meet",
  price: 99,
  /** Until this is filled in, Register buttons open the form on the workshop page. */
  registrationUrl: todo("Workshop registration / payment link") as Fact,
};

/** Every unfinished fact, for the build report. */
export const listTodos = (...more: unknown[]): string[] => {
  const found: string[] = [];
  const walk = (v: unknown) => {
    if (isTodo(v)) found.push(v.todo);
    else if (v && typeof v === "object") Object.values(v).forEach(walk);
  };
  [company, office, socials, { trainers, leaders, caseStudies, openings, teamLife, moreProducts }, trust, workshop, internshipFacts, ...more].forEach(walk);
  return found;
};
