import {
  Brain, BarChart3, LineChart, Terminal, Globe, Coffee, Layers, Shield, Users,
  Cloud, Megaphone, Calculator, PieChart, BatteryCharging, Wifi, Palette, DraftingCompass,
  type LucideIcon,
} from "lucide-react";

export interface Course {
  title: string;
  desc: string;
  icon: LucideIcon;
}

/**
 * All Aspireedge courses — the single list used by the Courses page,
 * the homepage programs section and the footer.
 * Add, remove or reorder courses here only.
 */
export const courses: Course[] = [
  { icon: Brain, title: "Artificial Intelligence & Machine Learning (AI & ML)", desc: "Machine learning, deep learning, NLP and building intelligent applications." },
  { icon: BarChart3, title: "Data Science", desc: "Python, statistics, machine learning and data visualization on real datasets." },
  { icon: LineChart, title: "Data Analytics", desc: "Excel, SQL, Power BI and Python to turn data into business insights." },
  { icon: Terminal, title: "Python Programming", desc: "Python fundamentals to advanced concepts with hands-on coding projects." },
  { icon: Globe, title: "Full Stack Web Development Using Python", desc: "Front-end, back-end with Django/Flask, databases and deployment." },
  { icon: Coffee, title: "Full Stack Web Development Using Java", desc: "Front-end, Java and Spring Boot back-end, databases and deployment." },
  { icon: Layers, title: "MERN Stack Development", desc: "MongoDB, Express, React and Node.js to build modern web apps." },
  { icon: Shield, title: "Cybersecurity", desc: "Network security, ethical hacking and protecting systems from threats." },
  { icon: Users, title: "Human Resource Management", desc: "Recruitment, employee relations, payroll and HR best practices." },
  { icon: Cloud, title: "Cloud Computing & DevOps", desc: "Cloud platforms, Docker, Kubernetes and CI/CD pipelines." },
  { icon: Megaphone, title: "Digital Marketing", desc: "SEO, social media, content and performance marketing." },
  { icon: Calculator, title: "Financial Modelling & Analysis", desc: "Financial statements, valuation and Excel-based financial models." },
  { icon: PieChart, title: "Business Analytics", desc: "Data-driven decision making with analytics tools and dashboards." },
  { icon: BatteryCharging, title: "Hybrid Electric Vehicle Technology", desc: "EV and hybrid powertrains, batteries and vehicle electronics." },
  { icon: Wifi, title: "Internet of Things (IoT)", desc: "Sensors, microcontrollers and connected devices with real projects." },
  { icon: Palette, title: "UI/UX Design", desc: "Design thinking, Figma, prototyping and user research." },
  { icon: DraftingCompass, title: "AutoCAD", desc: "2D drafting and 3D modelling for engineering and design." },
];
