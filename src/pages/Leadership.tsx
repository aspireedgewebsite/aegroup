import { Link } from "react-router-dom";
import { PageHero, PersonCards, Section, TodoNote } from "@/components/PageParts";
import { Button } from "@/components/ui/button";
import { company, known, leaders } from "@/data/site-facts";

const Leadership = () => {
  const people = known(leaders);
  const founder = known(company.founder);
  return (
    <>
      <PageHero
        title="Aspireedge Leadership Team"
        lead="The people who lead Aspireedge in Bhubaneswar, Odisha."
        parents={[{ name: "About", path: "/about" }]}
        current="Leadership Team"
      >
        <Button asChild variant="hero" size="lg">
          <Link to="/contact">Contact our team</Link>
        </Button>
      </PageHero>
      <Section title={people && "Our Leaders"} narrow={!people}>
        {people ? (
          <PersonCards people={people} />
        ) : (
          <div className="text-center text-lg text-muted-foreground leading-relaxed">
            {founder && (
              <div className="mb-8">
                <h2 className="font-heading font-semibold text-2xl text-foreground">{founder.name}</h2>
                <p className="text-primary font-medium">{founder.role}</p>
              </div>
            )}
            <p>
              Full profiles of our leadership team are on their way. Until then, read{" "}
              <Link to="/about" className="text-primary underline underline-offset-4">about Aspireedge</Link> or{" "}
              <Link to="/culture" className="text-primary underline underline-offset-4">how we work</Link>.
            </p>
            <p className="mt-4"><TodoNote of={leaders} /></p>
          </div>
        )}
      </Section>
    </>
  );
};

export default Leadership;
