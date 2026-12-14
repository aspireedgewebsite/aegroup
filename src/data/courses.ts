import {
  Brain, BarChart3, LineChart, Terminal, Globe, Coffee, Layers, Shield, Users,
  Cloud, Megaphone, Calculator, PieChart, BatteryCharging, Wifi, Palette, DraftingCompass,
  type LucideIcon,
} from "lucide-react";

export const courseCategories = [
  "AI & Data", "Software Development", "Cloud & Security", "Business", "Design & Engineering",
] as const;
export type CourseCategory = (typeof courseCategories)[number];

/** Tabs on the Courses page. Every course appears in at least one (checked by src/test/seo.test.ts). */
export const courseTabs: { name: string; has: (c: Course) => boolean }[] = [
  { name: "All", has: () => true },
  { name: "AI & Data", has: (c) => c.category === "AI & Data" },
  { name: "Development", has: (c) => c.category === "Software Development" || c.category === "Cloud & Security" },
  { name: "Design", has: (c) => ["ui-ux-design", "autocad"].includes(c.slug) },
  { name: "Business", has: (c) => c.category === "Business" },
  { name: "Engineering", has: (c) => ["hybrid-electric-vehicle", "internet-of-things", "autocad"].includes(c.slug) },
];

export interface Course {
  slug: string;
  title: string;
  /** Short name for headings, buttons and search titles. */
  short: string;
  desc: string;
  icon: LucideIcon;
  category: CourseCategory;
  /** What the field is, in one plain sentence. */
  about: string;
  /** Topics covered, each with a one-line explanation. */
  topics: [name: string, text: string][];
  audience: string[];
  /** Roles that use these skills in general (not a placement promise). */
  roles: string[];
  internship?: string;
  service?: string;
  related: string[];
}

/** All Aspireedge courses. Every page, menu and sitemap reads this list; edit courses here only. */
export const courses: Course[] = [
  {
    slug: "ai-machine-learning", icon: Brain, category: "AI & Data", short: "AI & ML",
    title: "Artificial Intelligence & Machine Learning (AI & ML)",
    desc: "Machine learning, deep learning, NLP and building intelligent applications.",
    about: "Artificial intelligence and machine learning teach computers to find patterns in data and use them to predict, recognise and generate.",
    topics: [
      ["Machine learning", "Training models that learn from examples to classify, predict and recommend."],
      ["Deep learning", "Neural networks, the approach behind modern image, speech and language systems."],
      ["Natural language processing (NLP)", "Helping software read, understand and produce human language."],
      ["Intelligent applications", "Putting a trained model to work inside something people can use."],
    ],
    audience: ["Students and freshers aiming for a career in AI", "Developers who want to add AI to the software they build", "Professionals moving from data or IT roles into machine learning"],
    roles: ["Machine Learning Engineer", "AI Engineer", "NLP Engineer"],
    internship: "ai-ml", service: "genai-agentic-ai", related: ["data-science", "python-programming", "data-analytics"],
  },
  {
    slug: "data-science", icon: BarChart3, category: "AI & Data", short: "Data Science",
    title: "Data Science",
    desc: "Python, statistics, machine learning and data visualization on real datasets.",
    about: "Data science combines programming, statistics and machine learning to answer questions and make predictions from data.",
    topics: [
      ["Python", "The most widely used language for working with data."],
      ["Statistics", "Telling a real pattern apart from chance, and measuring how sure you can be."],
      ["Machine learning", "Building models that predict an outcome from past data."],
      ["Data visualization", "Turning results into charts that other people understand at a glance."],
    ],
    audience: ["Students and graduates who enjoy maths, logic and problem solving", "Analysts who want to move from reporting to prediction", "Developers interested in working with data"],
    roles: ["Data Scientist", "Data Analyst", "Machine Learning Engineer"],
    internship: "data-science", service: "data-science-machine-learning", related: ["data-analytics", "ai-machine-learning", "python-programming"],
  },
  {
    slug: "data-analytics", icon: LineChart, category: "AI & Data", short: "Data Analytics",
    title: "Data Analytics",
    desc: "Excel, SQL, Power BI and Python to turn data into business insights.",
    about: "Data analytics is the work of cleaning, querying and presenting data so that people can make better decisions.",
    topics: [
      ["Excel", "Cleaning, summarising and checking data in the tool most offices already use."],
      ["SQL", "Asking questions of a database and joining information from several tables."],
      ["Power BI", "Building interactive dashboards that stay up to date."],
      ["Python", "Automating repeated analysis and handling larger datasets."],
    ],
    audience: ["Freshers from any stream who like working with numbers", "Professionals who prepare reports and want faster, clearer ones", "Business owners who want to understand their own data"],
    roles: ["Data Analyst", "BI Analyst", "Reporting Analyst"],
    internship: "data-science", service: "data-engineering-bi", related: ["business-analytics", "data-science", "python-programming"],
  },
  {
    slug: "python-programming", icon: Terminal, category: "Software Development", short: "Python Programming",
    title: "Python Programming",
    desc: "Python fundamentals to advanced concepts with hands-on coding projects.",
    about: "Python is a readable, general-purpose programming language used in web development, automation, data science and AI.",
    topics: [
      ["Python fundamentals", "Variables, conditions, loops, functions and data structures."],
      ["Advanced concepts", "Object-oriented code, modules, files and handling errors properly."],
      ["Hands-on projects", "Writing complete programs, not only short exercises."],
    ],
    audience: ["Beginners choosing their first programming language", "Students preparing for data science, AI or web development", "Professionals who want to automate routine work"],
    roles: ["Python Developer", "Automation Engineer", "Junior Software Developer"],
    internship: "full-stack-development", service: "software-cloud", related: ["full-stack-python", "data-science", "ai-machine-learning"],
  },
  {
    slug: "full-stack-python", icon: Globe, category: "Software Development", short: "Full Stack Python",
    title: "Full Stack Web Development Using Python",
    desc: "Front-end, back-end with Django/Flask, databases and deployment.",
    about: "Full stack Python development means building both the part of a website people see and the Python server and database behind it.",
    topics: [
      ["Front-end", "The pages, forms and layouts that visitors use in their browser."],
      ["Django and Flask", "Two popular Python frameworks for building the server side of a website."],
      ["Databases", "Storing, updating and retrieving an application's information."],
      ["Deployment", "Putting a finished application online so that others can use it."],
    ],
    audience: ["Students and freshers who want to become web developers", "Python learners ready to build complete applications", "Professionals switching into software development"],
    roles: ["Full Stack Developer", "Python Web Developer", "Back-end Developer"],
    internship: "full-stack-development", service: "website-development", related: ["full-stack-java", "mern-stack", "python-programming"],
  },
  {
    slug: "full-stack-java", icon: Coffee, category: "Software Development", short: "Full Stack Java",
    title: "Full Stack Web Development Using Java",
    desc: "Front-end, Java and Spring Boot back-end, databases and deployment.",
    about: "Full stack Java development pairs a browser front end with a Java and Spring Boot back end, a combination common in large organisations.",
    topics: [
      ["Front-end", "Building the screens and forms that people use."],
      ["Java and Spring Boot", "Writing a structured, dependable server side in Java."],
      ["Databases", "Designing tables and connecting them to a Java application."],
      ["Deployment", "Packaging an application and running it on a server."],
    ],
    audience: ["Computer science and IT students who already study Java", "Freshers interested in enterprise software", "Java programmers who want to build for the web"],
    roles: ["Java Full Stack Developer", "Spring Boot Developer", "Back-end Developer"],
    internship: "full-stack-development", service: "software-cloud", related: ["full-stack-python", "mern-stack", "cloud-computing-devops"],
  },
  {
    slug: "mern-stack", icon: Layers, category: "Software Development", short: "MERN Stack",
    title: "MERN Stack Development",
    desc: "MongoDB, Express, React and Node.js to build modern web apps.",
    about: "MERN is a set of four tools, MongoDB, Express, React and Node.js, that lets one developer build a whole web app in JavaScript.",
    topics: [
      ["MongoDB", "A database that stores information as flexible documents."],
      ["Express", "A small framework for building the API your app talks to."],
      ["React", "Building fast, interactive screens from reusable components."],
      ["Node.js", "Running JavaScript on the server."],
    ],
    audience: ["Beginners who want to learn one language for front end and back end", "Front-end developers ready to work on the server side", "People planning to build their own web product"],
    roles: ["MERN Stack Developer", "React Developer", "Node.js Developer"],
    internship: "full-stack-development", service: "website-development", related: ["full-stack-python", "full-stack-java", "ui-ux-design"],
  },
  {
    slug: "cybersecurity", icon: Shield, category: "Cloud & Security", short: "Cybersecurity",
    title: "Cybersecurity",
    desc: "Network security, ethical hacking and protecting systems from threats.",
    about: "Cybersecurity is the practice of protecting networks, systems and data from attack, misuse and accidental loss.",
    topics: [
      ["Network security", "How networks are attacked and how they are defended."],
      ["Ethical hacking", "Testing systems for weaknesses, always with the owner's permission."],
      ["Protecting systems", "Reducing risk through safe configuration, monitoring and good habits."],
    ],
    audience: ["Students interested in networks and how systems work", "IT support and network staff moving into security", "Developers who want to write safer software"],
    roles: ["Security Analyst", "Ethical Hacker", "Network Security Engineer"],
    internship: "cyber-security", service: "software-cloud", related: ["cloud-computing-devops", "python-programming", "internet-of-things"],
  },
  {
    slug: "human-resource-management", icon: Users, category: "Business", short: "Human Resource Management",
    title: "Human Resource Management",
    desc: "Recruitment, employee relations, payroll and HR best practices.",
    about: "Human resource management covers how an organisation hires, pays, supports and keeps its people.",
    topics: [
      ["Recruitment", "Writing roles, finding candidates and running fair interviews."],
      ["Employee relations", "Handling communication, concerns and conflict at work."],
      ["Payroll", "How salaries, deductions and records are managed."],
      ["HR best practices", "Policies and habits that keep a workplace fair and organised."],
    ],
    audience: ["Commerce, management and arts students considering HR", "Administrators who already handle some HR work", "Business owners building their first team"],
    roles: ["HR Executive", "Recruiter", "Payroll Executive"],
    service: "strategy-consulting", related: ["business-analytics", "digital-marketing", "financial-modelling"],
  },
  {
    slug: "cloud-computing-devops", icon: Cloud, category: "Cloud & Security", short: "Cloud Computing & DevOps",
    title: "Cloud Computing & DevOps",
    desc: "Cloud platforms, Docker, Kubernetes and CI/CD pipelines.",
    about: "Cloud computing rents computing power over the internet, and DevOps is the set of practices for releasing software to it quickly and safely.",
    topics: [
      ["Cloud platforms", "Servers, storage and networking that you rent instead of own."],
      ["Docker", "Packaging an application so that it runs the same way everywhere."],
      ["Kubernetes", "Running and scaling many containers together."],
      ["CI/CD pipelines", "Testing and releasing code automatically after each change."],
    ],
    audience: ["Developers who want to manage how their software is released", "System administrators moving to the cloud", "IT students interested in infrastructure"],
    roles: ["Cloud Engineer", "DevOps Engineer", "Site Reliability Engineer"],
    internship: "cloud-devops", service: "software-cloud", related: ["cybersecurity", "full-stack-java", "python-programming"],
  },
  {
    slug: "digital-marketing", icon: Megaphone, category: "Business", short: "Digital Marketing",
    title: "Digital Marketing",
    desc: "SEO, social media, content and performance marketing.",
    about: "Digital marketing is how organisations reach, persuade and keep customers online.",
    topics: [
      ["SEO", "Helping web pages get found in search engines."],
      ["Social media", "Planning and publishing content that suits each platform."],
      ["Content", "Writing and producing material that people find useful."],
      ["Performance marketing", "Running paid campaigns and measuring what they return."],
    ],
    audience: ["Students and freshers who enjoy writing, design or analysis", "Business owners who want to promote their own work", "Marketing staff moving from offline to online"],
    roles: ["Digital Marketing Executive", "SEO Specialist", "Social Media Manager"],
    internship: "digital-marketing", service: "business-websites", related: ["business-analytics", "ui-ux-design", "human-resource-management"],
  },
  {
    slug: "financial-modelling", icon: Calculator, category: "Business", short: "Financial Modelling",
    title: "Financial Modelling & Analysis",
    desc: "Financial statements, valuation and Excel-based financial models.",
    about: "Financial modelling means building a spreadsheet that represents how a business earns and spends, so that decisions can be tested before they are made.",
    topics: [
      ["Financial statements", "Reading the income statement, balance sheet and cash flow together."],
      ["Valuation", "Common ways to estimate what a business or project is worth."],
      ["Excel-based models", "Building clear, checkable models with inputs, calculations and outputs."],
    ],
    audience: ["Commerce, finance and MBA students", "Accountants moving towards analysis", "Founders who need to plan and present their numbers"],
    roles: ["Financial Analyst", "Investment Analyst", "Business Finance Associate"],
    service: "data-engineering-bi", related: ["business-analytics", "data-analytics", "human-resource-management"],
  },
  {
    slug: "business-analytics", icon: PieChart, category: "Business", short: "Business Analytics",
    title: "Business Analytics",
    desc: "Data-driven decision making with analytics tools and dashboards.",
    about: "Business analytics uses data to explain what is happening in an organisation and to guide what it should do next.",
    topics: [
      ["Data-driven decisions", "Framing a business question so that data can answer it."],
      ["Analytics tools", "Exploring and summarising business data."],
      ["Dashboards", "Presenting the few numbers that matter to the people who need them."],
    ],
    audience: ["Management and commerce students", "Team leads who report on performance", "Professionals who want to support decisions with evidence"],
    roles: ["Business Analyst", "Operations Analyst", "Product Analyst"],
    internship: "data-science", service: "data-engineering-bi", related: ["data-analytics", "financial-modelling", "digital-marketing"],
  },
  {
    slug: "hybrid-electric-vehicle", icon: BatteryCharging, category: "Design & Engineering", short: "Hybrid Electric Vehicle",
    title: "Hybrid Electric Vehicle Technology",
    desc: "EV and hybrid powertrains, batteries and vehicle electronics.",
    about: "Hybrid electric vehicle technology covers how electric and hybrid vehicles store energy, turn it into motion and control the process.",
    topics: [
      ["EV and hybrid powertrains", "How motors, engines and transmissions work together."],
      ["Batteries", "How packs store energy, and what affects range, life and safety."],
      ["Vehicle electronics", "The sensors and controllers that manage a modern vehicle."],
    ],
    audience: ["Mechanical, electrical and automobile engineering students", "Diploma holders interested in the EV industry", "Automotive technicians updating their skills"],
    roles: ["EV Design Engineer", "Battery Systems Engineer", "Automotive Electronics Technician"],
    service: "strategy-consulting", related: ["internet-of-things", "autocad", "python-programming"],
  },
  {
    slug: "internet-of-things", icon: Wifi, category: "Design & Engineering", short: "Internet of Things (IoT)",
    title: "Internet of Things (IoT)",
    desc: "Sensors, microcontrollers and connected devices with real projects.",
    about: "The Internet of Things connects everyday devices to the internet so that they can measure, report and respond.",
    topics: [
      ["Sensors", "Measuring temperature, motion, light and other real-world signals."],
      ["Microcontrollers", "Programming the small computers inside devices."],
      ["Connected devices", "Sending readings over a network and acting on them."],
      ["Real projects", "Building a working device from parts to result."],
    ],
    audience: ["Electronics, electrical and computer science students", "Hobbyists who want to build connected devices", "Engineers adding smart features to products"],
    roles: ["IoT Developer", "Embedded Systems Engineer", "Automation Engineer"],
    service: "data-engineering-bi", related: ["hybrid-electric-vehicle", "python-programming", "cybersecurity"],
  },
  {
    slug: "ui-ux-design", icon: Palette, category: "Design & Engineering", short: "UI/UX Design",
    title: "UI/UX Design",
    desc: "Design thinking, Figma, prototyping and user research.",
    about: "UI/UX design is the work of making digital products that are easy to understand, pleasant to use and useful to the people they are for.",
    topics: [
      ["Design thinking", "Understanding the problem before drawing a solution."],
      ["User research", "Learning what people need by talking to them and watching them."],
      ["Figma", "Designing screens in a widely used design tool."],
      ["Prototyping", "Making a clickable version to test before anything is built."],
    ],
    audience: ["Creative students from any background", "Graphic designers moving into digital products", "Developers who want to design better screens"],
    roles: ["UI Designer", "UX Designer", "Product Designer"],
    internship: "ui-ux-design", service: "ui-ux-design", related: ["mern-stack", "digital-marketing", "autocad"],
  },
  {
    slug: "autocad", icon: DraftingCompass, category: "Design & Engineering", short: "AutoCAD",
    title: "AutoCAD",
    desc: "2D drafting and 3D modelling for engineering and design.",
    about: "AutoCAD is software for producing precise technical drawings and models, used across engineering, architecture and construction.",
    topics: [
      ["2D drafting", "Producing accurate, dimensioned plans and drawings."],
      ["3D modelling", "Turning drawings into solid models that can be viewed from any side."],
    ],
    audience: ["Civil, mechanical and electrical engineering students", "Architecture and interior design students", "Draughtspeople moving from paper to software"],
    roles: ["CAD Designer", "Draughtsperson", "Design Engineer"],
    service: "ui-ux-design", related: ["hybrid-electric-vehicle", "ui-ux-design", "internet-of-things"],
  },
];

export const findCourse = (slug?: string) => courses.find((c) => c.slug === slug);

export const enrollSteps = [
  { title: "Register", desc: "Create your account on the Aspireedge learning platform." },
  { title: "Get Approved", desc: "Our team reviews and approves your application." },
  { title: "Access Course", desc: "Open your course materials on the learning platform." },
  { title: "Learn & Complete", desc: "Work through the modules and hands-on projects." },
  { title: "Get Certified", desc: "Receive your certificate when you complete the course." },
];

export interface Comparison {
  title: string;
  /** Courses whose pages show this table. */
  slugs: string[];
  columns: string[];
  rows: string[][];
}
export const comparisons: Comparison[] = [
  {
    title: "Full Stack Python vs Java vs MERN",
    slugs: ["full-stack-python", "full-stack-java", "mern-stack"],
    columns: ["", "Full Stack Python", "Full Stack Java", "MERN Stack"],
    rows: [
      ["Tech stack", "Python, Django/Flask, databases", "Java, Spring Boot, databases", "MongoDB, Express, React, Node.js"],
      ["Best for", "Beginners, and web apps that use data or AI", "Enterprise and large-scale systems", "Interactive web apps in one language, JavaScript"],
      ["Career roles", "Python Web Developer, Back-end Developer", "Java Full Stack Developer, Spring Boot Developer", "MERN Stack Developer, React Developer"],
    ],
  },
  {
    title: "Data Science vs Data Analytics vs Business Analytics",
    slugs: ["data-science", "data-analytics", "business-analytics"],
    columns: ["", "Data Science", "Data Analytics", "Business Analytics"],
    rows: [
      ["Main question", "What is likely to happen?", "What happened, and why?", "What should the business do next?"],
      ["What you work with", "Python, statistics, machine learning", "Excel, SQL, Power BI, Python", "Analytics tools and dashboards"],
      ["Best for", "People who enjoy coding and maths", "People who like finding answers in data", "People who like strategy and decisions"],
    ],
  },
];
