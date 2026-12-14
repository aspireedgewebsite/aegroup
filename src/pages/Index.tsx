import { Link } from "react-router-dom";
import { ArrowRight, Award, Briefcase, Calendar, ExternalLink, GraduationCap, Users } from "lucide-react";
import FaqList from "@/components/FaqList";
import HeroVisual from "@/components/HeroVisual";
import { Byline, LinkCard, Section } from "@/components/PageParts";
import { FollowUs, TrustSignals } from "@/components/Social";
import { Button } from "@/components/ui/button";
import { courses } from "@/data/courses";
import { homeFaqs } from "@/data/faqs";
import { internships } from "@/data/internships";
import { services } from "@/data/services";
import { brand, workshop } from "@/data/site-facts";
import { isUnitLive, units } from "@/data/units";
import { lmsLinkProps } from "@/lib/links";

const internshipHighlights = [
  { icon: Briefcase, title: "Real Projects", desc: "Work on real projects and build your portfolio." },
  { icon: GraduationCap, title: "Certificate", desc: "Earn a certificate when you complete." },
  { icon: Award, title: "Placement Assistance", desc: "Get support with your job search." },
  { icon: Users, title: "Mentorship", desc: "Get guidance from a mentor as you work." },
];

const Index = () => (
  <div className="min-h-screen">
    {/* Hero */}
    <section className="hero-gradient min-h-screen flex items-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-10" aria-hidden="true">
        <div className="absolute -top-4 -left-14 w-[30rem] h-[30rem] soft-glow text-secondary" />
        <div className="absolute -bottom-4 -right-14 w-[36rem] h-[36rem] soft-glow text-accent" />
      </div>
      <div className="container mx-auto px-4 relative z-10 pt-24 pb-16 lg:pt-16 lg:pb-0 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-accent font-medium mb-4 tracking-wide uppercase">Bhubaneswar, Odisha, India</p>
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-primary-foreground leading-tight mb-6">
            Aspireedge — Technology, Learning &amp; Marketing{" "}
            <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">Under One Group</span>
          </h1>
          <p className="text-primary-foreground/85 text-xl mb-8 leading-relaxed">
            AI, software and web services for businesses, and practical courses and internships for students and professionals.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button asChild variant="hero" size="lg">
              <Link to="/services">
                See our services <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="hero-outline" size="lg" className="border-primary-foreground/30 hover:bg-primary-foreground/10">
              <Link to="/courses">Explore courses</Link>
            </Button>
          </div>
        </div>
        <HeroVisual />
      </div>
    </section>

    {/* Workshop banner */}
    <section className="bg-navy text-primary-foreground px-4 py-10" aria-label="Upcoming workshop">
      <div className="container mx-auto px-0 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div>
          <h2 className="font-heading text-2xl font-bold mb-2">Live workshop: {workshop.title}</h2>
          <p className="flex items-center justify-center md:justify-start gap-2 text-primary-foreground/85">
            <Calendar size={18} aria-hidden="true" className="shrink-0" />
            {workshop.dateText}, {workshop.timeText}. Only ₹{workshop.price}.
          </p>
        </div>
        <Button asChild variant="accent" size="lg" className="shrink-0">
          <Link to={workshop.path}>See the workshop</Link>
        </Button>
      </div>
    </section>

    {/* Units */}
    <Section id="explore" title="Explore Aspireedge" subtitle="One group, three focused units. Choose where you want to go." muted>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {units.map((unit) => (
          <div key={unit.name} className="reveal bg-card rounded-xl p-8 card-elevated flex flex-col text-center">
            <div className="relative">
              {!isUnitLive(unit) && (
                <span className="absolute -top-2 right-0 rounded-full bg-primary/10 text-primary text-sm font-semibold px-3 py-1">Coming soon</span>
              )}
              <div className="w-14 h-14 rounded-xl brand-gradient shadow-md flex items-center justify-center mx-auto mb-4">
                <unit.icon className="text-white" size={28} aria-hidden="true" />
              </div>
            </div>
            <h3 className="font-heading font-semibold text-lg mb-2">{unit.name}</h3>
            <p className="text-muted-foreground leading-relaxed mb-6 flex-1">{unit.desc}</p>
            {isUnitLive(unit) ? (
              <Button asChild className="self-center">
                {unit.url.startsWith("/") ? (
                  <Link to={unit.url}>
                    Visit<span className="sr-only"> {unit.name}</span> <ArrowRight aria-hidden="true" />
                  </Link>
                ) : (
                  <a href={unit.url} target="_blank" rel="noopener noreferrer">
                    Visit<span className="sr-only"> {unit.name} (opens in a new tab)</span> <ExternalLink aria-hidden="true" />
                  </a>
                )}
              </Button>
            ) : (
              <p className="self-center h-12 flex items-center text-muted-foreground">Launching soon</p>
            )}
          </div>
        ))}
      </div>
    </Section>

    <Section title="What Is Aspireedge?" narrow>
      <p className="text-lg text-foreground/90 leading-relaxed text-center">{brand.description}</p>
      <p className="text-center mt-6">
        <Link to="/about" className="text-primary underline underline-offset-4">Read more about Aspireedge</Link>
        {" · "}
        <Link to="/bhubaneswar" className="text-primary underline underline-offset-4">Courses in Bhubaneswar</Link>
      </p>
    </Section>

    <Section title="Technical Services" subtitle="AI, data, software and web solutions for your business needs." muted>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {services.slice(0, 8).map((s) => (
          <LinkCard key={s.slug} to={`/services/${s.slug}`} icon={s.icon} title={s.title} desc={s.desc} action="View service" />
        ))}
      </div>
      <div className="text-center mt-10">
        <Button asChild size="lg">
          <Link to="/services">
            View all technical services <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </Section>

    <Section title="Aspireedge Courses" subtitle="Industry-aligned courses in Bhubaneswar and online.">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {courses.slice(0, 8).map((c) => (
          <LinkCard key={c.slug} to={`/courses/${c.slug}`} icon={c.icon} title={c.title} desc={c.desc} action="View course" />
        ))}
      </div>
      <div className="text-center mt-10">
        <Button asChild size="lg">
          <Link to="/courses">
            View all {courses.length} courses <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </Section>

    <Section title="Internships & Training" subtitle="Get practical experience with a certificate and placement assistance." muted>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {internshipHighlights.map((item) => (
          <div key={item.title} className="reveal bg-card rounded-xl p-6 card-elevated text-center">
            <div className="w-14 h-14 rounded-xl brand-gradient shadow-md flex items-center justify-center mx-auto mb-4">
              <item.icon className="text-white" size={28} aria-hidden="true" />
            </div>
            <h3 className="font-heading font-semibold mb-1">{item.title}</h3>
            <p className="text-muted-foreground">{item.desc}</p>
          </div>
        ))}
      </div>
      <ul className="flex flex-wrap justify-center gap-3 mt-10">
        {internships.map((i) => (
          <li key={i.slug}>
            <Link to={`/internships/${i.slug}`} className="inline-flex items-center h-12 px-5 rounded-full border border-border bg-card font-medium hover:border-primary hover:text-primary transition-colors">
              {i.short} Internship
            </Link>
          </li>
        ))}
      </ul>
    </Section>

    <TrustSignals />

    <Section title="Common Questions" narrow>
      <FaqList faqs={homeFaqs} />
      <p className="mt-6 text-center">
        <Link to="/faq" className="text-primary underline underline-offset-4">See all questions about Aspireedge</Link>
      </p>
    </Section>

    <FollowUs />

    <section className="hero-gradient px-4 py-16 text-center">
      <h2 className="font-heading text-3xl font-bold text-primary-foreground mb-4">Ready to start?</h2>
      <p className="text-primary-foreground/85 text-lg mb-8">Register on our learning platform, or ask us which course suits you.</p>
      <div className="flex flex-wrap justify-center gap-4">
        <Button asChild variant="hero" size="lg">
          <a {...lmsLinkProps} data-track="enroll_click" data-label="Homepage">Enroll now</a>
        </Button>
        <Button asChild variant="hero-outline" size="lg">
          <Link to="/contact">Ask a question</Link>
        </Button>
      </div>
    </section>
    <Byline />
  </div>
);

export default Index;
