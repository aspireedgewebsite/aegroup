import { BarChart3, Brain, Cloud, Code, Megaphone, Palette, Shield, type LucideIcon } from "lucide-react";

export interface Internship {
  slug: string;
  title: string;
  short: string;
  icon: LucideIcon;
  desc: string;
  tasks: string[];
  skills: string[];
  /** Matching courses (the closest one first) and service. */
  courses: string[];
  service: string;
}

/** All Aspireedge internships. Edit them here only. */
export const internships: Internship[] = [
  {
    slug: "full-stack-development", title: "Full Stack Development Intern", short: "Full Stack", icon: Code,
    desc: "Work on both sides of a web application, from the screens people use to the server and database behind them.",
    tasks: ["Build and improve web pages and forms", "Connect the front end to a back end and a database", "Find and fix bugs, and test your changes", "Share your work and act on your mentor's feedback"],
    skills: ["Front-end development", "Back-end development", "Databases", "Version control", "Debugging"],
    courses: ["mern-stack", "full-stack-python", "full-stack-java"], service: "website-development",
  },
  {
    slug: "data-science", title: "Data Science Intern", short: "Data Science", icon: BarChart3,
    desc: "Take a real project from raw data to a clear result that someone can act on.",
    tasks: ["Collect and clean data", "Explore it and look for patterns", "Build and check simple predictive models", "Present your findings with charts"],
    skills: ["Python", "SQL", "Statistics", "Data visualization", "Machine learning basics"],
    courses: ["data-science", "data-analytics", "business-analytics"], service: "data-science-machine-learning",
  },
  {
    slug: "ai-ml", title: "AI & ML Intern", short: "AI & ML", icon: Brain,
    desc: "Help build applications that learn from data and understand language, with guidance from a mentor.",
    tasks: ["Prepare data for training", "Train, test and compare models", "Experiment with language models and AI agents", "Document what worked and what did not"],
    skills: ["Python", "Machine learning", "Deep learning", "NLP", "Prompt design"],
    courses: ["ai-machine-learning", "data-science", "python-programming"], service: "genai-agentic-ai",
  },
  {
    slug: "digital-marketing", title: "Digital Marketing Intern", short: "Digital Marketing", icon: Megaphone,
    desc: "Plan, create and measure online content and campaigns on real projects.",
    tasks: ["Research keywords and topics", "Write and schedule social media posts", "Help improve web pages for search", "Track results and suggest improvements"],
    skills: ["SEO", "Content writing", "Social media", "Campaign basics", "Analytics"],
    courses: ["digital-marketing", "business-analytics", "ui-ux-design"], service: "business-websites",
  },
  {
    slug: "ui-ux-design", title: "UI/UX Design Intern", short: "UI/UX Design", icon: Palette,
    desc: "Design screens and flows for real projects, and improve them using feedback.",
    tasks: ["Study how people use a product", "Sketch flows and wireframes", "Design screens and prototypes in Figma", "Revise your designs after testing and review"],
    skills: ["Figma", "Wireframing", "Prototyping", "User research", "Visual design"],
    courses: ["ui-ux-design", "mern-stack", "digital-marketing"], service: "ui-ux-design",
  },
  {
    slug: "cloud-devops", title: "Cloud & DevOps Intern", short: "Cloud & DevOps", icon: Cloud,
    desc: "Learn how software is packaged, released and kept running by working on it directly.",
    tasks: ["Package applications with containers", "Set up automated build and release steps", "Help configure cloud resources", "Monitor systems and record fixes"],
    skills: ["Linux basics", "Docker", "CI/CD", "Cloud platforms", "Scripting"],
    courses: ["cloud-computing-devops", "cybersecurity", "full-stack-java"], service: "software-cloud",
  },
  {
    slug: "cyber-security", title: "Cyber Security Intern", short: "Cyber Security", icon: Shield,
    desc: "Practise finding and reducing security risks, responsibly and with permission.",
    tasks: ["Review systems for common weaknesses", "Practise ethical testing in approved environments", "Help write security checklists", "Report findings clearly and suggest fixes"],
    skills: ["Network security", "Ethical hacking basics", "Risk assessment", "Secure configuration", "Report writing"],
    courses: ["cybersecurity", "cloud-computing-devops", "python-programming"], service: "software-cloud",
  },
];

export const internshipBenefits = [
  "Work on real projects",
  "Mentorship while you work",
  "A certificate when you complete",
  "Remote and hybrid options",
  "Work you can show in your portfolio",
  "Placement assistance",
];

export const applySteps = [
  { title: "Browse Programs", desc: "Explore the available internship tracks." },
  { title: "Apply Online", desc: "Submit your application form." },
  { title: "Get Selected", desc: "Our team reviews and approves." },
  { title: "Start Learning", desc: "Begin your internship journey." },
];

export const findInternship = (slug?: string) => internships.find((i) => i.slug === slug);
