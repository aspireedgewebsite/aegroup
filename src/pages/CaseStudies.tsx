import { Link } from "react-router-dom";
import { PageHero, Section, TodoNote } from "@/components/PageParts";
import { Button } from "@/components/ui/button";
import { caseStudies, known } from "@/data/site-facts";

const CaseStudies = () => {
  const list = known(caseStudies);
  return (
    <>
      <PageHero
        title="Aspireedge Case Studies"
        lead="Real projects from our technical team: the problem, what we built and what changed."
        current="Case Studies"
        interest="your technical services"
      >
        <Button asChild variant="hero" size="lg">
          <Link to="/services">See our services</Link>
        </Button>
        <Button asChild variant="hero-outline" size="lg">
          <Link to="/contact">Discuss your project</Link>
        </Button>
      </PageHero>
      <Section narrow={!list}>
        {list ? (
          <div className="grid lg:grid-cols-2 gap-8">
            {list.map((c) => (
              <article key={c.title} className="bg-card rounded-xl p-6 md:p-8 card-elevated">
                <p className="text-primary font-medium mb-1">{c.client}</p>
                <h2 className="font-heading font-semibold text-2xl mb-4">{c.title}</h2>
                {([["The problem", c.problem], ["What we built", c.solution], ["The result", c.result]] as const).map(([label, text]) => (
                  <div key={label} className="mb-4">
                    <h3 className="font-semibold mb-1">{label}</h3>
                    <p className="text-muted-foreground leading-relaxed">{text}</p>
                  </div>
                ))}
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center text-lg text-muted-foreground leading-relaxed">
            <p>
              Our first case studies are on their way. We publish a project only when the client agrees. Until then, see{" "}
              <Link to="/industries" className="text-primary underline underline-offset-4">how we can help your industry</Link>.
            </p>
            <p className="mt-4"><TodoNote of={caseStudies} /></p>
          </div>
        )}
      </Section>
    </>
  );
};

export default CaseStudies;
