import { Link } from "react-router-dom";
import { Byline, LinkCard, PageHero, Section } from "@/components/PageParts";
import { Button } from "@/components/ui/button";
import { industries } from "@/data/industries";

const Industries = () => (
  <>
    <PageHero
      title="Industries Aspireedge Can Help"
      lead="See the common problems in your field and how our technical team in Bhubaneswar can help solve them."
      current="Industries"
      interest="solutions for my industry"
    >
      <Button asChild variant="hero" size="lg">
        <Link to="/contact">Tell us about your business</Link>
      </Button>
      <Button asChild variant="hero-outline" size="lg">
        <Link to="/services">See all technical services</Link>
      </Button>
    </PageHero>
    <Section title="Choose Your Industry">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {industries.map((i) => (
          <LinkCard key={i.slug} to={`/industries/${i.slug}`} icon={i.icon} title={i.name} desc={i.lead} action="See how we can help" />
        ))}
      </div>
      <p className="text-center text-muted-foreground mt-10">
        Your field is not here? Most of our services work in any industry.{" "}
        <Link to="/contact" className="text-primary underline underline-offset-4">Ask our team</Link>.
      </p>
    </Section>
    <Byline />
  </>
);

export default Industries;
