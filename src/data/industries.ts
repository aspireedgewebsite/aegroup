import { Building2, HeartPulse, Megaphone, Plane, School, Sparkles, Sun, type LucideIcon } from "lucide-react";

export interface Industry {
  slug: string;
  name: string;
  icon: LucideIcon;
  seoTitle: string;
  seoDescription: string;
  heading: string;
  lead: string;
  /** Two or three sentences that answer "how can Aspireedge help this industry?" */
  answer: string;
  challenges: [title: string, text: string][];
  /** Service slug, and what that service can do in this industry. */
  solutions: [service: string, text: string][];
}

/**
 * What our services can do for each industry. These describe common problems and possible solutions.
 * Do not add client names, results or numbers here: those belong in caseStudies in site-facts.ts, with permission.
 */
export const industries: Industry[] = [
  {
    slug: "medical-pharma", name: "Medical & Pharma", icon: HeartPulse,
    seoTitle: "AI & Software for Medical and Pharma Teams | Aspireedge",
    seoDescription: "AI, data, software and web solutions for clinics, hospitals and pharma companies, from Aspireedge in Bhubaneswar, Odisha. Tell us what slows your team down.",
    heading: "Technology for Medical and Pharma",
    lead: "AI, data, software and web solutions for clinics, hospitals, diagnostic centres and pharma companies.",
    answer: "Aspireedge can help medical and pharma organisations with document search, appointment and enquiry systems, reporting and websites. Our tools support staff with information and routine work. Medical decisions always stay with qualified professionals.",
    challenges: [
      ["Information is scattered", "Policies, product documents and reports sit in different folders, and staff lose time looking for the right version."],
      ["Too many routine calls", "Front-desk teams answer the same questions about timings, services and preparation all day."],
      ["Reports take too long", "Stock, sales or appointment figures are copied into spreadsheets by hand."],
    ],
    solutions: [
      ["genai-agentic-ai", "An assistant that answers from your own approved documents and shows the source."],
      ["software-cloud", "Appointment, enquiry and document systems with access limited by role."],
      ["data-engineering-bi", "Dashboards for stock, sales and appointments, built from the systems you already use."],
      ["website-development", "A clear website with services, timings, directions and an enquiry form."],
    ],
  },
  {
    slug: "education", name: "Education", icon: School,
    seoTitle: "AI, Web and Software Solutions for Education | Aspireedge",
    seoDescription: "Websites, portals, dashboards and AI assistants for schools, colleges and institutes, from Aspireedge, an EdTech company in Bhubaneswar, Odisha, India.",
    heading: "Technology for Schools, Colleges and Institutes",
    lead: "Websites, portals, data and AI tools, from a company that runs its own courses and learning platform.",
    answer: "Aspireedge can help schools, colleges and training institutes with admission enquiries, student portals, reporting and AI assistants. We run our own online courses, so we know the work from both sides: teaching and technology.",
    challenges: [
      ["Enquiries get lost", "Admission questions arrive by phone, email and WhatsApp, and nobody sees the full list."],
      ["Students need quick answers", "The same questions on dates, fees and documents come back every term."],
      ["Skills change quickly", "Students need practical experience in AI, data and software alongside their syllabus."],
    ],
    solutions: [
      ["website-development", "An admissions website that is quick on phones and sends every enquiry to one place."],
      ["genai-agentic-ai", "An assistant that answers common student questions from your official documents."],
      ["software-cloud", "Student and staff portals that connect to the systems you already have."],
      ["data-engineering-bi", "Dashboards for admissions, attendance and results."],
    ],
  },
  {
    slug: "solar", name: "Solar", icon: Sun,
    seoTitle: "Software, Data and Web Solutions for Solar | Aspireedge",
    seoDescription: "Websites, quotation tools, dashboards and AI assistants for solar installers and energy companies, from Aspireedge in Bhubaneswar, Odisha. Ask for a quote.",
    heading: "Technology for Solar Companies",
    lead: "Websites, quotation tools, dashboards and AI assistants for solar installers, dealers and plant operators.",
    answer: "Aspireedge can help solar companies collect enquiries, prepare quotes faster, track installations and read plant data. We build the website, the internal tools and the dashboards, and connect them so that your team enters information once.",
    challenges: [
      ["Slow quotes", "Each quote is worked out by hand, and interested customers move on while they wait."],
      ["No view of installations", "Site visits, approvals and installation dates are followed in calls and chat messages."],
      ["Plant data goes unused", "Generation figures are collected, but nobody has time to look for unusual drops."],
    ],
    solutions: [
      ["website-development", "A website that explains your systems and collects the details you need for a quote."],
      ["software-cloud", "Quotation and installation tracking, from first enquiry to handover."],
      ["data-engineering-bi", "Dashboards that bring generation figures from several sites together."],
      ["data-science-machine-learning", "Models that compare expected and actual generation and flag unusual drops."],
    ],
  },
  {
    slug: "travel-hospitality", name: "Travel & Hospitality", icon: Plane,
    seoTitle: "AI & Web Solutions for Travel and Hospitality | Aspireedge",
    seoDescription: "Booking websites, AI assistants and dashboards for hotels, travel agencies and tour operators, from Aspireedge in Bhubaneswar, Odisha. Talk to our team.",
    heading: "Technology for Travel and Hospitality",
    lead: "Booking websites, AI assistants and dashboards for hotels, travel agencies, tour operators and restaurants.",
    answer: "Aspireedge can help hotels, travel agencies and tour operators take direct enquiries and bookings, answer guests faster and understand demand. We build the website, the booking flow and the reports behind it.",
    challenges: [
      ["Few direct bookings", "Guests find you on other platforms because your own website is slow or cannot take a booking."],
      ["Questions at all hours", "Travellers ask about rooms, routes and rules when the desk is closed."],
      ["Hard to plan for demand", "Busy and quiet periods are guessed from memory instead of past bookings."],
    ],
    solutions: [
      ["website-development", "A quick, clear website with rooms, packages, photos and an enquiry or booking form."],
      ["genai-agentic-ai", "An assistant that answers common guest questions and passes the rest to your staff."],
      ["ui-ux-design", "A booking flow designed and tested for phones."],
      ["data-science-machine-learning", "Demand estimates based on your own booking history."],
    ],
  },
  {
    slug: "enterprises", name: "Enterprises", icon: Building2,
    seoTitle: "Enterprise AI, Data & Software Solutions | Aspireedge",
    seoDescription: "AI agents, data platforms, custom software and technology advice for enterprises, from Aspireedge in Bhubaneswar, Odisha. Start with one clear problem.",
    heading: "AI, Data and Software for Enterprises",
    lead: "AI agents, data platforms, custom software and advice for organisations with several teams and systems.",
    answer: "Aspireedge can help enterprises connect separate systems, agree on one set of figures and automate repeated work with AI agents. We suggest starting with one well-defined problem, measuring the result and then deciding what comes next.",
    challenges: [
      ["Systems do not talk", "Teams copy the same information between tools, and mistakes follow."],
      ["Different numbers for one question", "Two departments report two figures, and meetings are spent finding out why."],
      ["AI ideas without a plan", "There are many suggestions, but no agreed order, owner or measure of success."],
    ],
    solutions: [
      ["strategy-consulting", "A short list of AI and data projects, in order, each with an owner and a measure."],
      ["genai-agentic-ai", "AI agents for defined internal tasks, with people approving important steps."],
      ["data-engineering-bi", "Data pipelines and reports that give every team the same figures."],
      ["software-cloud", "Custom applications and links between the systems you already run."],
    ],
  },
  {
    slug: "ai", name: "AI", icon: Sparkles,
    seoTitle: "Engineering and Data Support for AI Teams | Aspireedge",
    seoDescription: "Data pipelines, AI agents, cloud software and interface design for AI startups and product teams, from Aspireedge in Bhubaneswar, Odisha. Tell us your idea.",
    heading: "Engineering for AI Startups and Product Teams",
    lead: "Data pipelines, agents, cloud software and interface design for teams that are building with AI.",
    answer: "Aspireedge can help AI startups and product teams turn a prototype into something people can use. We work on the parts around the model: clean data, retrieval, testing, cloud software and an interface that people understand.",
    challenges: [
      ["The demo works, the product does not", "A prototype answers well in a meeting but fails on real questions."],
      ["Data is not ready", "Documents and records need cleaning before a model can use them."],
      ["Users do not trust the answers", "The interface does not show where an answer came from or what to do when it is wrong."],
    ],
    solutions: [
      ["genai-agentic-ai", "Agents and retrieval pipelines tested on real questions, not only on examples."],
      ["data-engineering-bi", "Pipelines that collect, clean and update the data your model depends on."],
      ["software-cloud", "The application, interfaces and cloud setup around the model."],
      ["ui-ux-design", "Screens that show sources and let people correct the AI."],
    ],
  },
  {
    slug: "marketing", name: "Marketing", icon: Megaphone,
    seoTitle: "AI, Data & Web Tools for Marketing Teams | Aspireedge",
    seoDescription: "Landing pages, campaign dashboards and AI content workflows for marketing teams and agencies, from Aspireedge in Bhubaneswar, Odisha. Ask us for a quote.",
    heading: "Technology for Marketing Teams and Agencies",
    lead: "Landing pages, campaign dashboards and AI-assisted workflows for marketing teams and agencies.",
    answer: "Aspireedge can help marketing teams and agencies build landing pages, bring campaign figures into one report and use AI for first drafts, with a person approving the final version. Our own digital marketing service, Aspireedge Marketing, is coming soon.",
    challenges: [
      ["Figures in many places", "Ads, social media and website results each have their own report."],
      ["Landing pages take weeks", "Campaigns wait while a small page goes through a long queue."],
      ["Content is slow to produce", "Most of the time goes into first drafts and changing formats."],
    ],
    solutions: [
      ["website-development", "Quick landing pages that your team can update."],
      ["data-engineering-bi", "One dashboard for results from ads, social media and your website."],
      ["genai-agentic-ai", "Drafting workflows that follow your brand guide, with human approval."],
      ["ui-ux-design", "Page designs that make the next step clear to visitors."],
    ],
  },
];

export const findIndustry = (slug?: string) => industries.find((i) => i.slug === slug);
