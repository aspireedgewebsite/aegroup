import {
  BarChart3, Briefcase, Compass, Database, Globe, Layers, Monitor, Palette, ShoppingCart, Sparkles, Wrench,
  type LucideIcon,
} from "lucide-react";

export interface Service {
  slug: string;
  title: string;
  /** Short name for search titles. */
  short: string;
  icon: LucideIcon;
  desc: string;
  problem: string;
  solution: string;
  deliverables: string[];
  faq: [question: string, answer: string];
  course: string;
  internship: string;
  related: string[];
}

/** All Aspireedge Technical services. Edit them here only. */
export const services: Service[] = [
  {
    slug: "genai-agentic-ai", title: "GenAI & Agentic AI Solutions", short: "GenAI & Agentic AI", icon: Sparkles,
    desc: "LLM-powered agents, RAG pipelines, and copilots built for enterprise workflows.",
    problem: "Teams lose hours searching documents, copying information between tools and answering the same questions.",
    solution: "We build AI agents and assistants that read your own content, answer from it and carry out defined steps, with people kept in control of important decisions.",
    deliverables: ["A working AI agent or assistant for an agreed task", "A retrieval (RAG) pipeline connected to your documents", "Test results on real questions", "Documentation and handover"],
    faq: ["What is an AI agent?", "An AI agent is software that uses a language model to work towards a goal: it reads a request, decides on the next step, uses tools such as search or a database, and checks the result. Unlike a simple chatbot, it can complete a task rather than only reply, within limits that you set."],
    course: "ai-machine-learning", internship: "ai-ml", related: ["data-science-machine-learning", "strategy-consulting", "software-cloud"],
  },
  {
    slug: "data-science-machine-learning", title: "Data Science & Machine Learning", short: "Data Science & ML", icon: Database,
    desc: "Predictive modeling and decision intelligence built for measurable outcomes.",
    problem: "You have years of records, but decisions still rest on guesswork.",
    solution: "We turn that history into models that estimate what is likely to happen, and we agree how success will be measured before building anything.",
    deliverables: ["A review of your data and what it can support", "A tested predictive model", "A plain-language report on accuracy and limits", "Integration guidance or an API"],
    faq: ["How much data do I need for machine learning?", "It depends on the question. Simple predictions can work with a few thousand good records, while image or language tasks usually need more. Quality matters as much as quantity, so a project starts with a review of your data that shows what is realistic before you commit to building a model."],
    course: "data-science", internship: "data-science", related: ["data-engineering-bi", "genai-agentic-ai", "strategy-consulting"],
  },
  {
    slug: "data-engineering-bi", title: "Data Engineering & BI", short: "Data Engineering & BI", icon: BarChart3,
    desc: "Scalable pipelines, modern data foundations and reporting built for AI-readiness.",
    problem: "Reports take days, and two departments never show the same number.",
    solution: "We bring your data together in one dependable place, keep it updated automatically and build dashboards on top of it.",
    deliverables: ["Automated data pipelines", "A single, documented data store", "Dashboards for the numbers you agree on", "Training for the people who use them"],
    faq: ["What is the difference between data engineering and BI?", "Data engineering collects, cleans and stores data so that it can be trusted. Business intelligence, or BI, uses that data to produce reports and dashboards. The two depend on each other: a dashboard is only as reliable as the pipeline behind it, which is why we plan and deliver them together."],
    course: "data-analytics", internship: "data-science", related: ["data-science-machine-learning", "software-cloud", "strategy-consulting"],
  },
  {
    slug: "software-cloud", title: "Software Development & Cloud Solutions", short: "Software & Cloud", icon: Layers,
    desc: "Secure, production-grade applications and infrastructure that scale with your business.",
    problem: "Off-the-shelf tools do not fit how you work, and the old system cannot keep up.",
    solution: "We design and build software around your process and run it on cloud infrastructure that can grow with demand.",
    deliverables: ["A web application or internal tool", "Cloud hosting setup", "Automated testing and release steps", "Source code and documentation"],
    faq: ["Should I build custom software or buy a ready-made tool?", "Buy when a ready-made tool covers most of what you need, because it is quicker and cheaper to start. Build when your process is what sets you apart, when several tools must work together, or when licence costs keep growing. We can compare both options with you before any development begins."],
    course: "cloud-computing-devops", internship: "cloud-devops", related: ["website-development", "data-engineering-bi", "website-maintenance"],
  },
  {
    slug: "website-development", title: "Website Development", short: "Website Development", icon: Monitor,
    desc: "Custom, responsive websites built with modern technologies to establish your online presence.",
    problem: "Your website is slow, hard to use on a phone, or does not exist yet.",
    solution: "We build fast, mobile-friendly websites that explain what you do and make it easy to contact you.",
    deliverables: ["A responsive website", "Basic on-page SEO", "Contact form and analytics setup", "Launch support"],
    faq: ["What do I need to start a website project?", "You need a clear purpose, such as getting enquiries or selling products, and a rough idea of the pages. Your logo, text, photos and domain name help too, but they do not all have to be ready. We begin with a conversation, list what is missing and agree the scope before starting."],
    course: "mern-stack", internship: "full-stack-development", related: ["ui-ux-design", "website-maintenance", "business-websites"],
  },
  {
    slug: "website-maintenance", title: "Website Maintenance", short: "Website Maintenance", icon: Wrench,
    desc: "Keep your site updated, secure, and running smoothly with our maintenance plans.",
    problem: "Nobody owns your website, so content goes out of date and updates are missed.",
    solution: "We look after updates, backups, checks and small changes so that you can concentrate on your work.",
    deliverables: ["Regular updates and backups", "Security and uptime checks", "Content changes within the agreed plan", "A summary of the work done"],
    faq: ["Why does a website need maintenance?", "Websites rely on software that keeps changing. Without updates, security gaps appear, pages slow down and forms can stop working without anyone noticing. Regular maintenance covers updates, backups, checks and small content changes, so that problems are found early and your information stays correct for customers and search engines."],
    course: "cybersecurity", internship: "full-stack-development", related: ["website-development", "software-cloud", "e-commerce"],
  },
  {
    slug: "ui-ux-design", title: "UI/UX Design", short: "UI/UX Design", icon: Palette,
    desc: "Beautiful, user-centered designs that enhance engagement and drive conversions.",
    problem: "People visit your product but get confused, or leave before they finish.",
    solution: "We study how people use it, redesign the steps that cause trouble and test the result before it is built.",
    deliverables: ["User flows and wireframes", "Screen designs", "A clickable prototype", "A design guide for developers"],
    faq: ["What is the difference between UI and UX design?", "UX design decides how a product works: the steps, the structure and how easily people reach their goal. UI design decides how it looks: the colours, type, spacing and buttons. Good products need both, because an attractive screen still fails if people cannot work out what to do next."],
    course: "ui-ux-design", internship: "ui-ux-design", related: ["website-development", "e-commerce", "portfolio-websites"],
  },
  {
    slug: "e-commerce", title: "E-commerce Solutions", short: "E-commerce Development", icon: ShoppingCart,
    desc: "Complete online store setup with payment integration, inventory, and order management.",
    problem: "You sell through calls and messages, and orders are hard to track.",
    solution: "We set up an online store with payments, stock and orders in one place, designed for customers on phones.",
    deliverables: ["An online store with your products", "Payment integration", "Inventory and order management", "Training to run the store yourself"],
    faq: ["What does an online store need before it can launch?", "It needs product names, prices and clear photos, a payment method, delivery areas and charges, and policies for returns and privacy. It also needs someone to handle orders each day. We help you prepare a checklist, set up the store and test a complete order before it opens to customers."],
    course: "full-stack-python", internship: "full-stack-development", related: ["website-development", "website-maintenance", "ui-ux-design"],
  },
  {
    slug: "portfolio-websites", title: "Portfolio Websites", short: "Portfolio Website", icon: Briefcase,
    desc: "Showcase your work with a stunning, professional portfolio site.",
    problem: "Your best work is scattered across files, drives and social posts.",
    solution: "We put it on one clear site that shows what you do, who you have done it for and how to reach you.",
    deliverables: ["A personal or studio website", "Project pages that are easy to update", "A contact option", "A layout that works on phones"],
    faq: ["What should a portfolio website include?", "Include a short introduction, three to six of your strongest projects, what you did in each one, and an easy way to contact you. Explain the problem and the result, not only the pictures. A focused portfolio with a few well-explained projects is more convincing than a long gallery without context."],
    course: "ui-ux-design", internship: "ui-ux-design", related: ["business-websites", "ui-ux-design", "website-development"],
  },
  {
    slug: "business-websites", title: "Business Websites", short: "Business Website", icon: Globe,
    desc: "Corporate websites that communicate your brand story and generate leads.",
    problem: "Customers look you up online and cannot find clear, current information.",
    solution: "We build a company website that explains your services, answers common questions and turns visits into enquiries.",
    deliverables: ["Company, service and contact pages", "Enquiry forms and WhatsApp links", "Basic on-page SEO", "Analytics setup"],
    faq: ["How does a website bring enquiries to a business?", "A business website brings enquiries when people can find it, trust it and act on it. That means clear service pages that match what people search for, accurate contact details, proof of real work, and a short form or WhatsApp link on every page. Analytics then shows which pages bring results."],
    course: "digital-marketing", internship: "digital-marketing", related: ["website-development", "portfolio-websites", "website-maintenance"],
  },
  {
    slug: "strategy-consulting", title: "Strategy & Consulting", short: "Strategy & Consulting", icon: Compass,
    desc: "Advisory and roadmapping that turns AI ambition into a sequenced delivery plan.",
    problem: "You want to use AI or modernise your systems, but it is not clear where to begin.",
    solution: "We look at your goals, data and tools, then set out a practical order of work with the most useful steps first.",
    deliverables: ["A review of your current systems and data", "A shortlist of opportunities, ranked by value and effort", "A step-by-step roadmap", "A walkthrough with your team"],
    faq: ["Where should a business start with AI?", "Start with one task that is frequent, time-consuming and low risk, such as sorting enquiries or searching documents. Check that you have the information it needs, run a small trial and measure the time saved. If it works, extend it. Starting small costs less and shows what your team will really use."],
    course: "business-analytics", internship: "ai-ml", related: ["genai-agentic-ai", "data-science-machine-learning", "data-engineering-bi"],
  },
];

/** How every service project runs. */
export const serviceProcess = [
  { title: "Discuss", desc: "We listen to what you need and ask about your goals, users and deadlines." },
  { title: "Plan", desc: "We agree the scope, deliverables, timeline and cost in writing." },
  { title: "Build", desc: "We work in stages and show you progress so that you can give feedback." },
  { title: "Deliver", desc: "We test, hand over and explain how everything works." },
];

export const findService = (slug?: string) => services.find((s) => s.slug === slug);
