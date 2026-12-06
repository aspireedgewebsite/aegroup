import SectionHeading from "@/components/SectionHeading";
import { motion } from "framer-motion";
import { Target, Lightbulb, CheckCircle } from "lucide-react";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const whyUs = [
  "Industry-aligned curriculum",
  "Hands-on project-based learning",
  "Expert mentors from top companies",
  "Placement assistance & career support",
  "Recognized certifications",
  "Flexible learning schedules",
];

const About = () => {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="hero-gradient section-padding">
        <div className="container mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">About Aspireedge</h1>
            <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto">
              We're on a mission to transform tech education and empower the next generation of professionals.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="section-padding bg-background">
        <div className="container mx-auto max-w-4xl">
          <motion.div {...fadeUp}>
            <SectionHeading title="Who We Are" />
            <p className="text-muted-foreground leading-relaxed text-center">
              Aspireedge is an innovative EdTech and technical services company based in Bhubaneswar, Odisha, India. We bridge the gap between academic learning and industry demands by offering practical, skills-first programs in cutting-edge technologies. Our approach combines expert mentorship, real-world projects, and industry partnerships to create professionals who are truly job-ready.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-muted">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div className="bg-card rounded-xl p-8 card-elevated" {...fadeUp}>
              <div className="w-14 h-14 rounded-xl brand-gradient shadow-md flex items-center justify-center mb-4">
                <Lightbulb className="text-white" size={28} />
              </div>
              <h3 className="font-heading text-2xl font-bold mb-3">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To become a globally recognized platform that empowers every learner — regardless of background — to build a successful and fulfilling career in technology.
              </p>
            </motion.div>
            <motion.div className="bg-card rounded-xl p-8 card-elevated" {...fadeUp} transition={{ duration: 0.5, delay: 0.1 }}>
              <div className="w-14 h-14 rounded-xl brand-gradient shadow-md flex items-center justify-center mb-4">
                <Target className="text-white" size={28} />
              </div>
              <h3 className="font-heading text-2xl font-bold mb-3">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To democratize quality tech education through hands-on learning, industry mentorship, and real-world project experience, creating professionals who make an impact from day one.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="section-padding bg-background">
        <div className="container mx-auto max-w-3xl">
          <SectionHeading title="Why Choose Aspireedge" />
          <div className="grid sm:grid-cols-2 gap-4">
            {whyUs.map((item, i) => (
              <motion.div
                key={item}
                className="flex items-center gap-3 bg-card rounded-lg p-4 card-elevated"
                {...fadeUp}
                transition={{ duration: 0.3, delay: i * 0.06 }}
              >
                <CheckCircle className="text-secondary shrink-0" size={20} />
                <span className="text-sm font-medium">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
