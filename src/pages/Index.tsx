import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { units } from "@/data/units";
import HeroVisual from "@/components/HeroVisual";
import SectionHeading from "@/components/SectionHeading";
import SolutionsList from "@/components/SolutionsList";
import { courses } from "@/data/courses";
import { motion } from "framer-motion";
import {
  Brain, Code, BarChart3, Megaphone, Palette, Cloud, Shield,
  GraduationCap, Briefcase, Award, Users, Target, Lightbulb, Heart,
  Monitor, Wrench, ShoppingCart, Globe, ArrowRight, CheckCircle,
  Cpu, ExternalLink
} from "lucide-react";


const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

/** Homepage shows the first 8 courses; the full list is on /courses. */
const programs = courses.slice(0, 8);

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="hero-gradient min-h-screen flex items-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-4 -left-14 w-[30rem] h-[30rem] soft-glow text-secondary" />
          <div className="absolute -bottom-4 -right-14 w-[36rem] h-[36rem] soft-glow text-accent" />
        </div>
        <div className="container mx-auto px-4 relative z-10 pt-24 pb-16 lg:pt-16 lg:pb-0 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-accent font-medium mb-4 tracking-wide uppercase text-sm">Welcome to Aspireedge Group</p>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-primary-foreground leading-tight mb-6">
              Technology, Learning &amp; Marketing{" "}
              <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">Under One Group</span>
            </h1>
            <p className="text-primary-foreground/80 text-xl mb-8 leading-relaxed">
              Aspireedge Group brings together technical services, professional learning and digital marketing to help
              businesses and people grow.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild variant="hero" size="lg">
                <a href="#explore">
                  Explore Our Units <ArrowRight size={18} />
                </a>
              </Button>
              <Button asChild variant="hero-outline" size="lg" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </motion.div>

          {/* Animated group visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <HeroVisual />
          </motion.div>
        </div>
      </section>

      {/* Explore Aspireedge units */}
      <section id="explore" className="section-padding bg-muted scroll-mt-24" aria-label="Explore Aspireedge">
        <div className="container mx-auto">
          <SectionHeading
            title="Explore Aspireedge"
            subtitle="One group, three focused units. Choose where you want to go."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {units.map((unit, i) => {
              const isLive = unit.live && Boolean(unit.url);
              return (
                <motion.div
                  key={unit.name}
                  className="bg-card rounded-xl p-8 card-elevated flex flex-col text-center"
                  {...fadeUp}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <div className="relative">
                    {!isLive && (
                      <span className="absolute -top-2 right-0 rounded-full bg-primary/10 text-primary text-xs font-semibold px-3 py-1">
                        Coming soon
                      </span>
                    )}
                    <div className="w-14 h-14 rounded-xl brand-gradient shadow-md flex items-center justify-center mx-auto mb-4">
                      <unit.icon className="text-white" size={28} aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="font-heading font-semibold text-lg mb-2">{unit.name}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1">{unit.desc}</p>
                  {isLive ? (
                    <Button asChild variant="default" className="self-center">
                      <a
                        href={unit.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${unit.name} (opens in a new tab)`}
                      >
                        Visit <ExternalLink aria-hidden="true" />
                      </a>
                    </Button>
                  ) : (
                    <Button
                      disabled
                      variant="outline"
                      className="self-center bg-muted text-muted-foreground"
                      aria-label={`${unit.name}: coming soon`}
                    >
                      Visit
                    </Button>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <SectionHeading title="About Aspireedge" subtitle="Bridging the gap between education and industry with practical, skills-first learning." />
          <div className="grid md:grid-cols-3 gap-8 mt-8">
            {[
              { icon: Target, title: "Our Mission", desc: "To democratize quality tech education and create industry-ready professionals through hands-on learning and mentorship." },
              { icon: Lightbulb, title: "Our Vision", desc: "To become a leading platform that empowers every learner to build a successful career in technology." },
              { icon: Heart, title: "Why Aspireedge", desc: "Industry-aligned curriculum, expert mentors, real projects, and placement support that sets us apart." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                className="bg-card rounded-xl p-8 card-elevated text-center"
                {...fadeUp}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="w-14 h-14 rounded-xl brand-gradient shadow-md flex items-center justify-center mx-auto mb-4">
                  <item.icon className="text-white" size={28} />
                </div>
                <h3 className="font-heading font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="section-padding bg-muted">
        <div className="container mx-auto">
          <SectionHeading title="Our EdTech Programs" subtitle="Industry-aligned courses designed to make you job-ready." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {programs.map((prog, i) => (
              <motion.div
                key={prog.title}
                {...fadeUp}
                transition={{ duration: 0.4, delay: (i % 4) * 0.08 }}
              >
                <Link
                  to="/courses"
                  className="block h-full bg-card rounded-xl p-6 card-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <div className="w-12 h-12 rounded-lg brand-gradient shadow-md flex items-center justify-center mb-4">
                    <prog.icon className="text-white" size={24} aria-hidden="true" />
                  </div>
                  <h3 className="font-heading font-semibold mb-2">{prog.title}</h3>
                  <p className="text-muted-foreground text-sm">{prog.desc}</p>
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button asChild variant="default" size="lg">
              <Link to="/courses">
                View All Courses <ArrowRight size={18} />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Internships */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <SectionHeading title="Internships & Training" subtitle="Get real-world experience with our industry-oriented programs." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Briefcase, title: "Industry Projects", desc: "Work on live projects with real clients." },
              { icon: GraduationCap, title: "Certification", desc: "Earn recognized certificates upon completion." },
              { icon: Award, title: "Placement Assistance", desc: "Get placed with our hiring partners." },
              { icon: Users, title: "Expert Mentorship", desc: "Learn from experienced industry professionals." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                className="bg-card rounded-xl p-6 card-elevated text-center"
                {...fadeUp}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <div className="w-14 h-14 rounded-xl brand-gradient shadow-md flex items-center justify-center mx-auto mb-4">
                  <item.icon className="text-white" size={28} />
                </div>
                <h3 className="font-heading font-semibold mb-1">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Services */}
      <section className="section-padding bg-muted">
        <div className="container mx-auto">
          <SectionHeading title="Technical Services" subtitle="AI, data, software and web solutions for your business needs." />
          <SolutionsList limit={8} />
          <div className="text-center mt-10">
            <Button asChild variant="default" size="lg">
              <Link to="/services">
                View All Technical Services <ArrowRight size={18} />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
