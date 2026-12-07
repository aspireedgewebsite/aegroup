import type { ReactNode } from "react";
import { motion } from "framer-motion";

interface LegalPageProps {
  title: string;
  lastUpdated: string;
  children: ReactNode;
}

/** Shared layout for the Privacy Policy and Terms & Conditions pages. */
const LegalPage = ({ title, lastUpdated, children }: LegalPageProps) => (
  <div className="min-h-screen pt-16">
    <section className="hero-gradient section-padding">
      <div className="container mx-auto text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">{title}</h1>
          <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto">Last updated: {lastUpdated}</p>
        </motion.div>
      </div>
    </section>

    <section className="section-padding bg-background">
      <div className="container mx-auto max-w-3xl">
        {/* DRAFT: have this text reviewed (ideally by a legal professional) before relying on it. */}
        <div className="mb-8 rounded-xl border border-accent/40 bg-accent/10 px-5 py-4 text-sm text-foreground">
          <strong className="font-heading">Draft:</strong> this page is a draft and is under review.
        </div>
        <div className="space-y-8 text-muted-foreground leading-relaxed [&_h2]:font-heading [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-foreground [&_h2]:mb-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1 [&_a]:text-primary [&_a]:underline hover:[&_a]:text-primary/80">
          {children}
        </div>
      </div>
    </section>
  </div>
);

export default LegalPage;
