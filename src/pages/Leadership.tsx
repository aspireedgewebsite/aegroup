import { Link } from "react-router-dom";
import { Byline, PageHero, PersonCards, Section } from "@/components/PageParts";
import { Button } from "@/components/ui/button";
import { leaders } from "@/data/site-facts";

const Leadership = () => (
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
    <Section title={leaders.length ? "Our Leaders" : "Coming Soon"}>
      {leaders.length ? (
        <PersonCards people={leaders} />
      ) : (
        <p className="text-center text-lg text-muted-foreground">We will introduce our leadership team here soon.</p>
      )}
      <p className="mt-10 text-center text-lg text-muted-foreground">
        Read more <Link to="/about" className="text-primary underline underline-offset-4">about Aspireedge</Link> or{" "}
        <Link to="/culture" className="text-primary underline underline-offset-4">how we work</Link>.
      </p>
    </Section>
    <Byline />
  </>
);

export default Leadership;
