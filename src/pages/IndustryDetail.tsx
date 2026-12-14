import { Link, useParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";
import { Byline, LinkCard, PageHero, QuickAnswer, Section, Steps } from "@/components/PageParts";
import { ShareButtons } from "@/components/Social";
import { Button } from "@/components/ui/button";
import { findIndustry, industries } from "@/data/industries";
import { findService, serviceProcess } from "@/data/services";
import { whatsappUrl } from "@/lib/links";
import NotFound from "./NotFound";

const IndustryDetail = () => {
  const industry = findIndustry(useParams().slug);
  if (!industry) return <NotFound />;
  const about = `technology solutions for ${industry.name}`;

  return (
    <>
      <PageHero
        title={industry.heading}
        lead={industry.lead}
        parents={[{ name: "Industries", path: "/industries" }]}
        current={industry.name}
        interest={about}
      >
        <Button asChild variant="hero" size="lg">
          <a href="#callback">
            Talk to our team <ArrowRight aria-hidden="true" />
          </a>
        </Button>
        <Button asChild variant="hero-outline" size="lg">
          <a href={whatsappUrl(about)} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a>
        </Button>
      </PageHero>

      <Section narrow>
        <QuickAnswer>{industry.answer}</QuickAnswer>
      </Section>

      <Section title="Common Challenges" muted>
        <div className="grid md:grid-cols-3 gap-6">
          {industry.challenges.map(([title, text]) => (
            <div key={title} className="reveal bg-card rounded-xl p-6 card-elevated">
              <h3 className="font-heading font-semibold text-lg mb-2">{title}</h3>
              <p className="text-muted-foreground leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="How We Can Help" subtitle="Choose one service or combine several.">
        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {industry.solutions.map(([slug, text]) => {
            const s = findService(slug)!;
            return <LinkCard key={slug} to={`/services/${slug}`} icon={s.icon} title={s.title} desc={text} action="See the service" />;
          })}
        </div>
      </Section>

      <Section title="How We Work" muted>
        <Steps steps={serviceProcess} />
      </Section>

      <Section id="callback" title="Tell Us What You Need" subtitle="Leave your number and our team will call you about your project.">
        <div className="max-w-xl mx-auto bg-card rounded-xl p-6 md:p-8 card-elevated">
          <EnquiryForm callback interest="service" topic={industry.name} />
        </div>
      </Section>

      <Section title="Other Industries" muted narrow>
        <ul className="flex flex-wrap justify-center gap-3">
          {industries.filter((i) => i !== industry).map((i) => (
            <li key={i.slug}>
              <Link to={`/industries/${i.slug}`} className="inline-flex items-center gap-2 h-12 px-5 rounded-full border border-border bg-card font-medium hover:border-primary hover:text-primary transition-colors">
                <i.icon size={18} aria-hidden="true" /> {i.name}
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <ShareButtons title={`${industry.heading}: Aspireedge, Bhubaneswar`} />
      <Byline />
    </>
  );
};

export default IndustryDetail;
