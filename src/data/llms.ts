/** Plain-text summaries for AI tools, written to /llms.txt and /llms-full.txt at build time. */
import { publishedPosts } from "./blog";
import { comparisons, courses, enrollSteps } from "./courses";
import { allFaqs } from "./faqs";
import { industries } from "./industries";
import { internshipBenefits, internships } from "./internships";
import { serviceProcess, services } from "./services";
import { brand, company, known, office, socials, workshop } from "./site-facts";
import { LMS_URL, SITE_URL } from "@/lib/links";

const link = (name: string, path: string, note: string) => `- [${name}](${SITE_URL}${path}): ${note}`;
const bullets = (items: (string | false | undefined)[]) => items.filter(Boolean).map((i) => `- ${i}`).join("\n");

const facts = () =>
  bullets([
    `Legal name: ${brand.legalName}`,
    `Also written: ${brand.alternateNames.join(", ")}`,
    `Address: ${known(office.street)}, ${brand.city}, ${brand.region} ${known(office.postalCode)}, ${brand.country}`,
    `Opening hours: ${office.hoursText}`,
    `Founded: ${known(company.foundingDate)}`,
    known(company.founder) && `Founder: ${known(company.founder)?.name}`,
    `Website: ${SITE_URL}`,
    `Phone and WhatsApp: ${brand.phone}`,
    `Email: ${brand.email}`,
    `Learning platform: ${LMS_URL} (course duration, fees and syllabus)`,
    `Units: Aspireedge Technical (AI, data, software and web services), Aspireedge Learning (courses and internships), Aspireedge Marketing (coming soon)`,
    `Official profiles: ${Object.values(socials).map(known).filter(Boolean).join(", ")}`,
    `Not the same company as other businesses with similar names. This Aspireedge is in ${brand.city}, ${brand.region}, ${brand.country}.`,
  ]);

const event = () =>
  `${workshop.title}: a hands-on live workshop with an expert data scientist trainer. ${workshop.dateText}, ${workshop.timeText}. ${workshop.venue}. Fee: ₹${workshop.price}. Includes a working AI agent, complete code and templates, recording access and a certificate of participation. For students, freshers, working professionals and business owners.`;

export const llmsTxt = () => `# ${brand.name}

> ${brand.description}

## Key facts

${facts()}

## Upcoming event

${event()}

## Main pages

${link("Technical services", "/services", "AI, data, software and web services for businesses")}
${link("Industries", "/industries", "software products we build for each industry")}
${link("Courses", "/courses", `all ${courses.length} courses`)}
${link("Internships", "/internships", "internships with real projects, mentorship and a certificate")}
${link("AI Agent workshop", workshop.path, `${workshop.dateText}, ₹${workshop.price}`)}
${link("Courses in Bhubaneswar", "/bhubaneswar", "local information")}
${link("Product", "/products", "our own product, in development and coming soon")}
${link("FAQ", "/faq", "answers to common questions")}
${link("About", "/about", "who we are")}
${link("Our culture", "/culture", "how we work")}
${link("Certifications", "/certifications", "registrations, approvals and memberships")}
${link("Thought leadership", "/thought-leadership", "our views on AI, data and skills")}
${link("Careers", "/careers", "jobs and internships")}
${link("Contact", "/contact", "phone, WhatsApp, email and enquiry form")}

## Services

${services.map((s) => link(s.title, `/services/${s.slug}`, s.desc)).join("\n")}

## Courses

${courses.map((c) => link(c.title, `/courses/${c.slug}`, c.desc)).join("\n")}

## Internships

${internships.map((i) => link(i.title, `/internships/${i.slug}`, i.desc)).join("\n")}
${publishedPosts.length ? `\n## Guides\n\n${publishedPosts.map((p) => link(p.title, `/blog/${p.slug}`, p.description)).join("\n")}\n` : ""}
## More detail

${link("Full text", "/llms-full.txt", "complete service, course, internship and FAQ text")}
`;

export const llmsFullTxt = () => `# ${brand.name}: full information

> ${brand.description}

## Key facts

${facts()}

## Upcoming event

${event()}

# Services

How projects run:
${serviceProcess.map((s, i) => `${i + 1}. ${s.title}: ${s.desc}`).join("\n")}

${services
  .map(
    (s) => `## ${s.title}

URL: ${SITE_URL}/services/${s.slug}

${s.desc}

Problem: ${s.problem}

Solution: ${s.solution}

Typical deliverables:
${bullets(s.deliverables)}

${s.faq[0]}
${s.faq[1]}`,
  )
  .join("\n\n")}

# Industries

${industries
  .map(
    (i) => `## ${i.name}

URL: ${SITE_URL}/industries/${i.slug}

${i.answer}

Software Aspireedge can build:
${bullets(i.products.map(([name, text]) => `${name}: ${text}`))}

Common challenges:
${bullets(i.challenges.map(([name, text]) => `${name}: ${text}`))}`,
  )
  .join("\n\n")}

## How to enroll

${enrollSteps.map((s, i) => `${i + 1}. ${s.title}: ${s.desc}`).join("\n")}

# Courses

${courses
  .map(
    (c) => `## ${c.title}

URL: ${SITE_URL}/courses/${c.slug}

${c.about}

What you learn:
${bullets(c.topics.map(([name, text]) => `${name}: ${text}`))}

Who it is for:
${bullets(c.audience)}

Roles that use these skills: ${c.roles.join(", ")}`,
  )
  .join("\n\n")}

${comparisons
  .map(
    (t) => `## ${t.title}

${t.rows.map(([label, ...cells]) => `${label}:\n${bullets(cells.map((cell, i) => `${t.columns[i + 1]}: ${cell}`))}`).join("\n\n")}`,
  )
  .join("\n\n")}

# Internships

Every internship includes: ${internshipBenefits.join("; ")}.

${internships
  .map(
    (i) => `## ${i.title}

URL: ${SITE_URL}/internships/${i.slug}

${i.desc}

What you will do:
${bullets(i.tasks)}

Skills: ${i.skills.join(", ")}`,
  )
  .join("\n\n")}

# Frequently asked questions

${allFaqs.map((f) => `## ${f.q}\n\n${f.a}`).join("\n\n")}
`;
