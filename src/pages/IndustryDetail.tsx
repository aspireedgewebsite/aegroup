import { Link, useParams } from "react-router-dom";
import { ArrowRight, CheckCircle, Eye, FileCheck, MessageSquare, Users } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";
import { IndustryPhoto, ReadyToWork } from "@/components/IndustryParts";
import { Byline, LinkCard, PageHero, Section, Steps } from "@/components/PageParts";
import { ShareButtons } from "@/components/Social";
import { Button } from "@/components/ui/button";
import { findIndustry, industries, whyAspireedge } from "@/data/industries";
import { findService, serviceProcess } from "@/data/services";
import { whatsappUrl } from "@/lib/links";
import NotFound from "./NotFound";

const whyIcons = [Users, FileCheck, Eye, MessageSquare];

const IndustryDetail = () => {
  const industry = findIndustry(useParams().slug);
  if (!industry) return <NotFound />;
  const about = `software products for ${industry.name}`;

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

      <Section>
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <IndustryPhoto industry={industry} priority className="rounded-2xl shadow-lg" />
          <div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">Aspireedge for {industry.name}</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">{industry.answer}</p>
            <ul className="mt-6 space-y-3">
              {industry.products.slice(0, 4).map(([title]) => (
                <li key={title} className="flex items-center gap-3 font-medium">
                  <CheckCircle className="text-primary shrink-0" size={20} aria-hidden="true" /> {title}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section title="What We Can Build for You" subtitle="Choose one product, or connect several into one system." muted>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {industry.products.map(([title, text]) => (
            <div key={title} className="reveal bg-card rounded-xl p-6 card-elevated flex gap-4">
              <span className="w-12 h-12 rounded-lg brand-gradient shadow-md flex items-center justify-center shrink-0">
                <industry.icon className="text-white" size={24} aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-heading font-semibold text-lg mb-2">{title}</h3>
                <p className="text-muted-foreground leading-relaxed">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="What We Can Solve" subtitle="Problems we often see in this field.">
        <div className="grid md:grid-cols-3 gap-6">
          {industry.challenges.map(([title, text]) => (
            <div key={title} className="reveal bg-card rounded-xl p-6 card-elevated">
              <h3 className="font-heading font-semibold text-lg mb-2">{title}</h3>
              <p className="text-muted-foreground leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="How We Solve It" subtitle="The services behind every product we build." muted>
        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {industry.solutions.map(([slug, text]) => {
            const s = findService(slug)!;
            return <LinkCard key={slug} to={`/services/${slug}`} icon={s.icon} title={s.title} desc={text} action="See the service" />;
          })}
        </div>
      </Section>

      <Section title="Why Aspireedge">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyAspireedge.map(([title, text], i) => {
            const Icon = whyIcons[i];
            return (
              <div key={title} className="reveal bg-card rounded-xl p-6 card-elevated">
                <span className="w-12 h-12 rounded-lg brand-gradient shadow-md flex items-center justify-center mb-4">
                  <Icon className="text-white" size={24} aria-hidden="true" />
                </span>
                <h3 className="font-heading font-semibold text-lg mb-2">{title}</h3>
                <p className="text-muted-foreground leading-relaxed">{text}</p>
              </div>
            );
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
      <ReadyToWork about={about} />
    </>
  );
};

export default IndustryDetail;
