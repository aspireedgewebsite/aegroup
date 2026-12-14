import { Link } from "react-router-dom";
import { Lightbulb, Target } from "lucide-react";
import { Byline, CheckList, Nap, PageHero, PersonCards, Section } from "@/components/PageParts";
import { PageVideos } from "@/components/Social";
import { Button } from "@/components/ui/button";
import { brand, company, known, leaders, office } from "@/data/site-facts";
import { formatDate } from "@/lib/links";

const whyUs = [
  "Industry-aligned courses",
  "Hands-on, project-based learning",
  "Mentorship during internships",
  "Placement assistance for interns",
  "Certificates on completion",
  "Online learning platform",
];

const About = () => {
  const employees = known(company.numberOfEmployees);
  const founded = known(company.foundingDate);
  return (
    <>
      <PageHero
        title="About Aspireedge"
        lead="An EdTech and technology services company in Bhubaneswar, Odisha, for businesses and learners."
        current="About"
      >
        <Button asChild variant="hero" size="lg">
          <Link to="/services">See our services</Link>
        </Button>
        <Button asChild variant="hero-outline" size="lg">
          <Link to="/courses">Explore our courses</Link>
        </Button>
      </PageHero>

      <Section title="Who We Are" narrow>
        <p className="text-lg text-foreground/90 leading-relaxed text-center">{brand.description}</p>
        <p className="text-muted-foreground leading-relaxed text-center mt-6">
          We work to close the gap between what people study and what employers and businesses need. Our technical team
          builds systems for organisations, and our courses teach the same kinds of skills through practical projects.
        </p>
        {employees && <p className="text-center font-heading text-xl font-semibold text-primary mt-6">A team of {employees}+ people</p>}
      </Section>

      <Section muted>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="reveal bg-card rounded-xl p-8 card-elevated">
            <div className="w-14 h-14 rounded-xl brand-gradient shadow-md flex items-center justify-center mb-4">
              <Lightbulb className="text-white" size={28} aria-hidden="true" />
            </div>
            <h2 className="font-heading text-2xl font-bold mb-3">Our Vision</h2>
            <p className="text-muted-foreground leading-relaxed">
              To become a platform that empowers every learner, regardless of background, to build a successful and fulfilling career in
              technology.
            </p>
          </div>
          <div className="reveal bg-card rounded-xl p-8 card-elevated">
            <div className="w-14 h-14 rounded-xl brand-gradient shadow-md flex items-center justify-center mb-4">
              <Target className="text-white" size={28} aria-hidden="true" />
            </div>
            <h2 className="font-heading text-2xl font-bold mb-3">Our Mission</h2>
            <p className="text-muted-foreground leading-relaxed">
              To democratize quality tech education through hands-on learning, mentorship and real-world project experience.
            </p>
          </div>
        </div>
      </Section>

      <Section title="What We Do" narrow>
        <ul className="space-y-4 text-muted-foreground leading-relaxed">
          <li>
            <strong className="text-foreground">Aspireedge Technical</strong> provides{" "}
            <Link to="/services" className="text-primary underline underline-offset-4">AI, data, software and web services</Link>.
          </li>
          <li>
            <strong className="text-foreground">Aspireedge Learning</strong> runs our{" "}
            <Link to="/courses" className="text-primary underline underline-offset-4">courses</Link> and{" "}
            <Link to="/internships" className="text-primary underline underline-offset-4">internships</Link>.
          </li>
          <li>
            <strong className="text-foreground">Aspireedge Marketing</strong> is coming soon.
          </li>
        </ul>
        <h3 className="font-heading font-semibold text-lg mt-10 mb-4">Areas we work in</h3>
        <ul className="flex flex-wrap gap-3">
          {brand.knowsAbout.map((k) => (
            <li key={k} className="rounded-full border border-border px-5 py-2">
              {k}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Why Choose Aspireedge" muted narrow>
        <CheckList items={whyUs} />
      </Section>

      <Section title="Our Leadership" narrow>
        <PersonCards people={leaders} />
        {founded && <p className="text-center text-muted-foreground mt-8">Aspireedge was founded on {formatDate(founded)}.</p>}
      </Section>

      <PageVideos />

      <Section title="Where to Find Us" narrow>
        <Nap className="text-center text-lg" />
        <p className="text-center text-lg text-muted-foreground mt-4">{office.hoursText}</p>
      </Section>
      <Byline />
    </>
  );
};

export default About;
