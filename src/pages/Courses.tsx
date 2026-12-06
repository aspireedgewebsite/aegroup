import { Button } from "@/components/ui/button";
import { lmsLinkProps } from "@/lib/links";
import SectionHeading from "@/components/SectionHeading";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { courses } from "@/data/courses";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const steps = [
  { num: "01", title: "Register", desc: "Create your account on Aspireedge" },
  { num: "02", title: "Get Approved", desc: "Admin reviews and approves your application" },
  { num: "03", title: "Access Course", desc: "Get instant access to course materials" },
  { num: "04", title: "Learn & Complete", desc: "Complete modules with hands-on projects" },
  { num: "05", title: "Get Certified", desc: "Earn your industry-recognized certificate" },
];

const Courses = () => {
  return (
    <div className="min-h-screen pt-16">
      <section className="hero-gradient section-padding">
        <div className="container mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
              Aspireedge EdTech — Learn Skills That Matter
            </h1>
            <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto">
              Industry-aligned courses to fast-track your career in tech.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Courses */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <SectionHeading
            title="Our Courses"
            subtitle={`${courses.length} industry-aligned courses across technology, business and engineering.`}
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((c, i) => (
              <motion.div
                key={c.title}
                className="bg-card rounded-xl p-6 card-elevated flex flex-col"
                {...fadeUp}
                transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
              >
                <div className="w-12 h-12 rounded-lg brand-gradient shadow-md flex items-center justify-center mb-4">
                  <c.icon className="text-white" size={24} aria-hidden="true" />
                </div>
                <h3 className="font-heading font-semibold text-lg mb-2">{c.title}</h3>
                <p className="text-muted-foreground text-sm flex-1">{c.desc}</p>
                <Button asChild variant="secondary" size="sm" className="w-full mt-4">
                  <a {...lmsLinkProps}>
                    Enroll Now <ArrowRight size={16} />
                  </a>
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding bg-muted">
        <div className="container mx-auto">
          <SectionHeading title="How It Works" subtitle="Your journey from registration to certification." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                className="text-center"
                {...fadeUp}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <div className="w-16 h-16 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center mx-auto mb-3 font-heading font-bold text-lg">
                  {step.num}
                </div>
                <h4 className="font-heading font-semibold mb-1">{step.title}</h4>
                <p className="text-muted-foreground text-sm">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Courses;
