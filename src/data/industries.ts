import { Building2, HeartPulse, Megaphone, Plane, School, Sparkles, Sun, type LucideIcon } from "lucide-react";

export interface Industry {
  slug: string;
  name: string;
  icon: LucideIcon;
  seoTitle: string;
  seoDescription: string;
  heading: string;
  lead: string;
  /** Photo in public/images/industries/<slug>.webp (sources in reports/photo-credits.md). */
  photoAlt: string;
  /** Two or three sentences that answer "how can Aspireedge help this industry?" */
  answer: string;
  /** Software we can build for this industry. Possible products, not finished ones. */
  products: [title: string, text: string][];
  challenges: [title: string, text: string][];
  /** Service slug, and what that service can do in this industry. */
  solutions: [service: string, text: string][];
}

/**
 * The software we build for each industry. These describe common problems and products we can build, not past projects.
 * Do not add client names, results or numbers here: those belong in caseStudies in site-facts.ts, with permission.
 */
export const industries: Industry[] = [
  {
    slug: "medical-pharma", name: "Medical & Pharma", icon: HeartPulse,
    seoTitle: "Medical & Pharma Software Development | Aspireedge",
    seoDescription: "Aspireedge builds software for clinics, hospitals and pharma companies: appointments, patient portals, stock, dashboards and AI help. Bhubaneswar, Odisha.",
    heading: "Software Products for Medical and Pharma",
    lead: "We build software for clinics, hospitals, diagnostic centres and pharma companies.",
    photoAlt: "Stethoscope beside a person typing on a laptop",
    answer: "Aspireedge builds software products for medical and pharma organisations, from appointment booking and patient portals to stock tracking and AI document search. Our tools support staff with information and routine work. Medical decisions always stay with qualified professionals.",
    products: [
      ["Clinic Management Software", "Appointments, patient visits, billing and daily reports in one system."],
      ["Patient Portal", "Book a visit, see reports and receive reminders from a phone."],
      ["Pharmacy and Stock System", "Track batches, expiry dates and stock levels, with alerts before items run out."],
      ["Pharma Field Sales App", "Visits, orders and samples recorded by the field team as they work."],
      ["AI Document Assistant", "Answers staff questions from your approved documents and shows the source."],
      ["Health Dashboards", "Appointments, sales and stock on one screen."],
    ],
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
    seoTitle: "Education Software & Learning Products | Aspireedge",
    seoDescription: "Aspireedge builds education software: learning platforms, school and college management, student apps, online exams and AI tutors. Based in Bhubaneswar, Odisha.",
    heading: "Education Software and Learning Products",
    lead: "We build software products for schools, colleges, coaching institutes and training companies, and we run our own courses too.",
    photoAlt: "Students studying at long tables in a university library",
    answer: "Aspireedge builds software products for education and learning, such as learning platforms, student portals, online exams and AI study assistants. We also teach: we run our own courses and internships, so we know what students, teachers and administrators need from software.",
    products: [
      ["Learning Management System", "Courses, videos, assignments, progress and certificates on one platform."],
      ["School and College Management Software", "Admissions, attendance, fees, timetables and results in one place."],
      ["Student and Parent App", "Notices, homework, results and fee reminders on the phone."],
      ["Online Exam Platform", "Question banks, timed tests, marking and result reports."],
      ["AI Study Assistant", "Answers questions from your own course material and suggests what to practise."],
      ["Admissions Website", "Course pages and enquiry forms that send every lead to one list."],
    ],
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
    seoTitle: "Solar Software Products for Solar Companies | Aspireedge",
    seoDescription: "Aspireedge builds solar software for solar companies: quotation tools, installation tracking, plant monitoring, service apps and customer portals. Odisha.",
    heading: "Solar Software Products for Solar Companies",
    lead: "We build software for solar installers, dealers, EPC companies and plant operators.",
    photoAlt: "Workers on a lift installing solar panels on a canopy",
    answer: "Aspireedge builds solar software products for solar companies. They cover the whole job: collecting enquiries, preparing quotes, tracking installations, monitoring generation and handling service requests. Your team enters information once and everyone works from the same record.",
    products: [
      ["Solar CRM", "Every enquiry, site visit and follow-up in one list."],
      ["Quotation Software", "System size, components, price and savings estimate in a ready-to-send quote."],
      ["Installation Tracker", "Survey, approvals, material, installation and handover, step by step for each site."],
      ["Plant Monitoring Dashboard", "Generation from several sites on one screen, with alerts for unusual drops."],
      ["Service and Maintenance App", "Complaints, visits, photos and spare parts recorded by technicians on site."],
      ["Customer Portal", "Documents, warranty details, generation and service requests for each customer."],
    ],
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
    seoTitle: "Travel Agency Software & Hotel Systems | Aspireedge",
    seoDescription: "Aspireedge builds a complete digital ecosystem for travel agencies and hotels: booking website, CRM, itinerary builder, payments, apps and AI help in one.",
    heading: "A Complete Digital Ecosystem for Travel Agencies and Hotels",
    lead: "We build connected software for travel agencies, tour operators, hotels and restaurants.",
    photoAlt: "Reception desk in a hotel lobby",
    answer: "Aspireedge builds a connected ecosystem for travel agencies and hotels: the booking website, customer records, itineraries, payments, partner access and reports all share the same data. You can start with one part and add the others when you need them.",
    products: [
      ["Booking Website and App", "Packages, rooms, dates and prices, with online enquiry or booking."],
      ["Travel CRM", "Every lead, traveller, conversation and follow-up in one place."],
      ["Itinerary and Quote Builder", "Day-by-day plans with hotels, transport and prices, ready to send."],
      ["Agent and Supplier Portal", "Rates, availability and bookings shared with your partners."],
      ["Payments and Accounts", "Advance, balance, refunds and supplier dues for each booking."],
      ["AI Travel Assistant", "Answers common questions at any hour and passes the rest to your team."],
    ],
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
    seoTitle: "Enterprise Software, AI & Data Products | Aspireedge",
    seoDescription: "Aspireedge builds enterprise software: ERP and CRM modules, workflow automation, AI agents and dashboards for growing companies. Based in Bhubaneswar, Odisha.",
    heading: "Enterprise Software, AI and Data Products",
    lead: "We build software, AI agents and data platforms for organisations with several teams and systems.",
    photoAlt: "Modern office building with coloured glass panels",
    answer: "Aspireedge builds software products for enterprises, such as ERP and CRM modules, approval workflows, AI agents and management dashboards. We connect them to the systems you already run. We suggest starting with one well-defined problem and measuring the result.",
    products: [
      ["Custom ERP Modules", "Purchase, inventory, projects and finance, built around your own process."],
      ["CRM Platform", "Leads, customers, quotes and support in one record."],
      ["Workflow Automation", "Requests and approvals that move by themselves, with a full history."],
      ["AI Agents for Teams", "Agents for defined internal tasks, with people approving important steps."],
      ["Management Dashboards", "One set of figures for every department."],
      ["Employee Portal", "Leave, documents, notices and training in one place."],
    ],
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
    seoTitle: "AI Product Development for Startups & Teams | Aspireedge",
    seoDescription: "Aspireedge builds AI products: agents, chatbots, document search, voice assistants and prediction tools for startups and businesses. Bhubaneswar, Odisha, India.",
    heading: "AI Product Development",
    lead: "We build AI products for startups, product teams and businesses, from first prototype to working software.",
    photoAlt: "Program code on a computer monitor",
    answer: "Aspireedge builds AI products such as agents, chatbots, document search and prediction tools. We work on the whole product and not only the model: clean data, testing on real questions, cloud software and an interface that people understand.",
    products: [
      ["AI Agents", "Software that plans, uses your tools and completes a defined task."],
      ["Business Chatbots", "Website and WhatsApp assistants that answer from your own content."],
      ["AI Document Search", "Ask a question and get the answer with its source."],
      ["Voice Assistants", "Speech-based help for calls, forms and field work."],
      ["Prediction Tools", "Models that estimate demand, risk or delays from your past records."],
      ["AI Features for Your App", "Add summaries, recommendations or smart search to software you already have."],
    ],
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
    seoTitle: "Marketing Software & AI Tools for Agencies | Aspireedge",
    seoDescription: "Aspireedge builds marketing software: campaign dashboards, lead management, landing page builders and AI content tools for teams and agencies. Odisha, India.",
    heading: "Marketing Software Products for Teams and Agencies",
    lead: "We build software that helps marketing teams and agencies plan, publish and measure.",
    photoAlt: "Laptop on a desk showing charts and graphs",
    answer: "Aspireedge builds software products for marketing teams and agencies, such as campaign dashboards, lead management and AI content tools. A person always approves the final content. Our own digital marketing service, Aspireedge Marketing, is coming soon.",
    products: [
      ["Campaign Dashboard", "Ads, social media and website results in one report."],
      ["Lead Management System", "Leads from every channel, scored, assigned and followed up."],
      ["Landing Page Builder", "Pages in your brand style that the team can publish without a developer."],
      ["AI Content Studio", "First drafts that follow your brand guide, with an approval step."],
      ["Social Media Planner", "A shared calendar for posts, approvals and results."],
      ["Client Portal for Agencies", "Reports, files and approvals for each client in one place."],
    ],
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

/** The same for every industry. Facts only: no client numbers or ratings. */
export const whyAspireedge: [title: string, text: string][] = [
  ["One Team for the Whole Job", "AI, data, software, websites and design are handled by one team, so you do not have to connect several suppliers."],
  ["Plan and Cost in Writing", "We agree the scope, deliverables, timeline and cost in writing before any work starts."],
  ["You See the Progress", "We work in stages and show you each one, so you can give feedback while changes are still easy."],
  ["We Explain What We Build", "We also teach technology, so you get clear handover and documentation that your team can follow."],
];

export const industryPhoto = (slug: string, small = false) => `/images/industries/${slug}${small ? "-640" : ""}.webp`;

export const findIndustry = (slug?: string) => industries.find((i) => i.slug === slug);
