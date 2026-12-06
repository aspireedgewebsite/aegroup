import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Sparkles, Database, BarChart3, Layers, Compass, ArrowRight,
  Monitor, Wrench, Palette, ShoppingCart, Briefcase, Globe,
} from "lucide-react";

/**
 * All Aspireedge Technical Services, in one list. Shown on the homepage and the
 * Technical Services page; edit the list here and both update.
 */
export const solutions = [
  { icon: Sparkles, title: "GenAI & Agentic AI Solutions", desc: "LLM-powered agents, RAG pipelines, and copilots built for enterprise workflows." },
  { icon: Database, title: "Data Science & Machine Learning", desc: "Predictive modeling and decision intelligence built for measurable outcomes." },
  { icon: BarChart3, title: "Data Engineering & BI", desc: "Scalable pipelines, modern data foundations and reporting built for AI-readiness." },
  { icon: Layers, title: "Software Development & Cloud Solutions", desc: "Secure, production-grade applications and infrastructure that scale with your business." },
  { icon: Monitor, title: "Website Development", desc: "Custom, responsive websites built with modern technologies to establish your online presence." },
  { icon: Wrench, title: "Website Maintenance", desc: "Keep your site updated, secure, and running smoothly with our maintenance plans." },
  { icon: Palette, title: "UI/UX Design", desc: "Beautiful, user-centered designs that enhance engagement and drive conversions." },
  { icon: ShoppingCart, title: "E-commerce Solutions", desc: "Complete online store setup with payment integration, inventory, and order management." },
  { icon: Briefcase, title: "Portfolio Websites", desc: "Showcase your work with a stunning, professional portfolio site." },
  { icon: Globe, title: "Business Websites", desc: "Corporate websites that communicate your brand story and generate leads." },
  { icon: Compass, title: "Strategy & Consulting", desc: "Advisory and roadmapping that turns AI ambition into a sequenced delivery plan." },
];

interface SolutionsListProps {
  className?: string;
  /** Show only the first N services (e.g. on the homepage). */
  limit?: number;
}

/** Technical services as a card grid, styled like the EdTech Programs cards. */
const SolutionsList = ({ className = "", limit }: SolutionsListProps) => (
  <div className={`grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 ${className}`}>
    {solutions.slice(0, limit).map((s, i) => (
      <motion.div
        key={s.title}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: (i % 4) * 0.08 }}
      >
        <Link
          to="/contact"
          aria-label={`${s.title}: contact us`}
          className="group h-full bg-card rounded-xl p-6 card-elevated flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <div className="w-12 h-12 rounded-lg brand-gradient shadow-md flex items-center justify-center mb-4">
            <s.icon className="text-white" size={24} aria-hidden="true" />
          </div>
          <h3 className="font-heading font-semibold mb-2">{s.title}</h3>
          <p className="text-muted-foreground text-sm flex-1">{s.desc}</p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
            Enquire
            <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
      </motion.div>
    ))}
  </div>
);

export default SolutionsList;
