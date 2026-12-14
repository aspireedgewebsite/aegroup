import FaqList from "@/components/FaqList";
import { Byline, LinkCard, PageHero, Section, Steps } from "@/components/PageParts";
import { Button } from "@/components/ui/button";
import { coreFaqs } from "@/data/faqs";
import { serviceProcess, services } from "@/data/services";
import { Link } from "react-router-dom";

const ITServices = () => (
  <>
    <PageHero
      title="Aspireedge Technical Services in Bhubaneswar"
      lead="AI, data, software and web solutions for businesses in Bhubaneswar, across Odisha and the rest of India."
      current="Technical Services"
      interest="your technical services"
    >
      <Button asChild variant="hero" size="lg">
        <Link to="/contact">Discuss your project</Link>
      </Button>
    </PageHero>

    <Section title="Our Services" subtitle="From strategy to production, built around your business.">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {services.map((s) => (
          <LinkCard key={s.slug} to={`/services/${s.slug}`} icon={s.icon} title={s.title} desc={s.desc} action="View service" />
        ))}
      </div>
    </Section>

    <Section title="How We Work" muted>
      <Steps steps={serviceProcess} />
    </Section>

    <Section title="Common Questions" narrow>
      <FaqList faqs={[coreFaqs.services]} />
    </Section>
    <Byline />
  </>
);

export default ITServices;
