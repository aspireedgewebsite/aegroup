import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { IndustryPhoto, ReadyToWork } from "@/components/IndustryParts";
import { Byline, PageHero, Section } from "@/components/PageParts";
import { Button } from "@/components/ui/button";
import { industries } from "@/data/industries";

const Industries = () => (
  <>
    <PageHero
      title="Software Products by Industry"
      lead="Aspireedge builds software for education, solar, travel, medical and other fields. Choose yours to see what we can build."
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
          <Link
            key={i.slug}
            to={`/industries/${i.slug}`}
            className="reveal group bg-card rounded-xl overflow-hidden card-elevated flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <div className="overflow-hidden">
              <IndustryPhoto industry={i} className="transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none" />
            </div>
            <div className="p-6 flex flex-col flex-1">
              <h3 className="font-heading font-semibold text-xl mb-2 flex items-center gap-2">
                <i.icon size={22} className="text-primary shrink-0" aria-hidden="true" /> {i.name}
              </h3>
              <span className="text-muted-foreground flex-1">{i.lead}</span>
              <span className="mt-4 inline-flex items-center gap-1 font-medium text-primary">
                See what we can build<span className="sr-only">: {i.name}</span>
                <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </div>
      <p className="text-center text-muted-foreground mt-10">
        Your field is not here? Most of our services work in any industry.{" "}
        <Link to="/contact" className="text-primary underline underline-offset-4">Ask our team</Link>.
      </p>
    </Section>
    <Byline />
    <ReadyToWork />
  </>
);

export default Industries;
