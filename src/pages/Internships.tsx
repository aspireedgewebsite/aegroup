import { ArrowRight } from "lucide-react";
import FaqList from "@/components/FaqList";
import { Byline, CheckList, LinkCard, PageHero, Section, Steps } from "@/components/PageParts";
import { Button } from "@/components/ui/button";
import { coreFaqs } from "@/data/faqs";
import { applySteps, internshipBenefits, internships } from "@/data/internships";
import { lmsLinkProps } from "@/lib/links";

const Apply = () => (
  <Button asChild variant="hero" size="lg">
    <a {...lmsLinkProps} data-track="apply_click" data-label="Internships page">
      Apply for an internship <ArrowRight aria-hidden="true" />
    </a>
  </Button>
);

const Internships = () => (
  <>
    <PageHero
      title="Aspireedge Internship Programs in Bhubaneswar & Online"
      lead="Real projects, mentorship and a certificate for students and freshers, with remote and hybrid options."
      current="Internships"
      interest="an internship"
    >
      <Apply />
    </PageHero>

    <Section title="Available Programs">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {internships.map((i) => (
          <LinkCard key={i.slug} to={`/internships/${i.slug}`} icon={i.icon} title={i.title} desc={i.desc} action="View internship" />
        ))}
      </div>
    </Section>

    <Section title="Why Intern With Us" muted narrow>
      <CheckList items={internshipBenefits} />
    </Section>

    <Section title="Application Process">
      <Steps steps={applySteps} />
      <div className="text-center mt-10">
        <Apply />
      </div>
    </Section>

    <Section title="Internship Questions" muted narrow>
      <FaqList faqs={[coreFaqs.internships, coreFaqs.placement]} />
    </Section>
    <Byline />
  </>
);

export default Internships;
