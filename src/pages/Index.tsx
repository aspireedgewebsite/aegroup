import { Link } from "react-router-dom";
import { ArrowRight, Award, Briefcase, ExternalLink, GraduationCap, Users } from "lucide-react";
import { CertificationStrip } from "@/components/Certifications";
import FaqList from "@/components/FaqList";
import { Waves } from "@/components/HeroParts";
import HomeHero from "@/components/HomeHero";
import { CardSlider, Counter, Marquee } from "@/components/HomeMotion";
import { Byline, CourseCard, LinkCard, Section } from "@/components/PageParts";
import { IndustryShowcase, WhyPanel } from "@/components/Showcase";
import { FollowUs, TrustSignals } from "@/components/Social";
import { Button } from "@/components/ui/button";
import { courses } from "@/data/courses";
import { homeFaqs } from "@/data/faqs";
import { internships } from "@/data/internships";
import { services } from "@/data/services";
import { brand, company, known } from "@/data/site-facts";
import { isUnitLive, units } from "@/data/units";
import { lmsLinkProps } from "@/lib/links";

const internshipHighlights = [
  { icon: Briefcase, title: "Real Projects", desc: "Work on real projects and build your portfolio." },
  { icon: GraduationCap, title: "Certificate", desc: "Earn a certificate when you complete." },
  { icon: Award, title: "Placement Assistance", desc: "Get support with your job search." },
  { icon: Users, title: "Mentorship", desc: "Get guidance from a mentor as you work." },
];

const stats: [label: string, value: number, after?: string][] = [
  ["Technical services", services.length],
  ["Courses", courses.length],
  ["Internships", internships.length],
  ["People in our team", known(company.numberOfEmployees) ?? 0, "+"],
];

const technologies = [
  "Python", "Java", "React", "Node.js", "MongoDB", "SQL", "Power BI", "TensorFlow", "AWS", "Docker", "Figma", "AutoCAD",
];

const Index = () => (
  <div className="min-h-screen">
    <HomeHero />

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

    <section aria-label="Aspireedge in numbers" className="bg-background px-4 md:px-8 lg:px-16 pb-28">
      <dl className="container mx-auto px-0 max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {stats.map(([label, value, after]) => (
          <div key={label} className="flex flex-col-reverse">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="font-heading text-4xl md:text-5xl font-bold text-primary"><Counter value={value} />{after}</dd>
          </div>
        ))}
      </dl>
    </section>

    <Section title="Technical Services" subtitle="AI, data, software and web solutions for your business needs." muted>
      <CardSlider
        label="Technical services"
        items={services.slice(0, 8).map((s) => ({
          key: s.slug,
          card: <LinkCard to={`/services/${s.slug}`} icon={s.icon} title={s.title} desc={s.desc} action="View service" />,
        }))}
      >
        <Button asChild size="lg" className="px-4 sm:px-8">
          <Link to="/services">
            View all technical services <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </CardSlider>
    </Section>

    <IndustryShowcase />

    <WhyPanel />

    <CertificationStrip />

    <Section title="Aspireedge Courses" subtitle="Industry-aligned courses in Bhubaneswar and online.">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {courses.slice(0, 8).map((c) => (
          <CourseCard key={c.slug} course={c} />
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

    <section className="bg-background pb-28 px-4 md:px-8 lg:px-16" aria-label="Technologies we teach">
      <p className="text-center font-medium text-muted-foreground mb-6">Technologies we teach</p>
      <Marquee items={technologies} label="Technologies we teach" />
    </section>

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

    <section data-no-reveal className="sheet hero-gradient relative overflow-hidden px-4 pt-20 pb-28 text-center">
      <Waves />
      <h2 className="relative font-heading text-3xl font-bold text-primary-foreground mb-4">Ready to start?</h2>
      <p className="relative text-primary-foreground/85 text-lg mb-8">Register on our learning platform, or ask us which course suits you.</p>
      <div className="relative flex flex-wrap justify-center gap-4">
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
