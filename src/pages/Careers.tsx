import { Link } from "react-router-dom";
import { Mail } from "lucide-react";
import { Byline, LinkCard, PageHero, Section, TodoNote, WithPhoto } from "@/components/PageParts";
import { Button } from "@/components/ui/button";
import { internships } from "@/data/internships";
import { brand, known, openings } from "@/data/site-facts";

const mailto = (subject: string) => `mailto:${brand.email}?subject=${encodeURIComponent(subject)}`;

const Careers = () => {
  const jobs = known(openings);
  return (
    <>
      <PageHero
        title="Careers at Aspireedge"
        lead="Work or intern with an EdTech and technology services company in Bhubaneswar, Odisha."
        current="Career"
        interest="working at Aspireedge"
      >
        <Button asChild variant="hero" size="lg">
          <a href={mailto("Job application")}>
            <Mail aria-hidden="true" /> Send your CV
          </a>
        </Button>
        <Button asChild variant="hero-outline" size="lg">
          <Link to="/internships">See internships</Link>
        </Button>
      </PageHero>

      <Section title="Open Positions" narrow>
        {jobs?.length ? (
          <ul className="space-y-6">
            {jobs.map((j) => (
              <li key={j.title} className="bg-card rounded-xl p-6 card-elevated">
                <h3 className="font-heading font-semibold text-xl mb-1">{j.title}</h3>
                <p className="text-primary font-medium mb-2">{j.type} · {j.place}</p>
                <p className="text-muted-foreground leading-relaxed mb-4">{j.summary}</p>
                <Button asChild><a href={mailto(`Application: ${j.title}`)}>Apply<span className="sr-only"> for {j.title}</span></a></Button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="text-center text-lg text-muted-foreground leading-relaxed">
            <p>
              We have no open positions listed here at the moment. You can still send your CV to{" "}
              <a href={mailto("Job application")} className="text-primary underline underline-offset-4 break-all">{brand.email}</a>. Tell us
              which kind of work you are looking for and add a link to a project you are proud of.
            </p>
            <p className="mt-4"><TodoNote of={openings} /></p>
          </div>
        )}
      </Section>

      <Section title="Start with an Internship" subtitle="Real projects, mentorship and a certificate, with remote and hybrid options." muted>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {internships.map((i) => (
            <LinkCard key={i.slug} to={`/internships/${i.slug}`} icon={i.icon} title={`${i.short} Internship`} desc={i.desc} action="See the internship" />
          ))}
        </div>
      </Section>

      <Section title="How We Work">
        <WithPhoto photo="office-desk">
        <p className="text-lg text-muted-foreground leading-relaxed">
          Read about <Link to="/culture" className="text-primary underline underline-offset-4">our culture</Link> before you apply.
        </p>
        </WithPhoto>
      </Section>
      <Byline />
    </>
  );
};

export default Careers;
