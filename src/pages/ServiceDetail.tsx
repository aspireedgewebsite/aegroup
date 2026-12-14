import { useParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";
import FaqList from "@/components/FaqList";
import { Byline, CheckList, CourseCard, LinkCard, PageHero, QuickAnswer, Section, Steps, WithPhoto } from "@/components/PageParts";
import { ShareButtons } from "@/components/Social";
import { Button } from "@/components/ui/button";
import { findCourse } from "@/data/courses";
import { serviceFaqs } from "@/data/faqs";
import { findInternship } from "@/data/internships";
import { servicePhotos } from "@/data/photos";
import { findService, serviceProcess } from "@/data/services";
import { whatsappUrl } from "@/lib/links";
import NotFound from "./NotFound";

const ServiceDetail = () => {
  const service = findService(useParams().slug);
  if (!service) return <NotFound />;

  const course = findCourse(service.course)!;
  const internship = findInternship(service.internship)!;

  return (
    <>
      <PageHero
        title={`${service.title} in Bhubaneswar - Aspireedge`}
        lead={`${service.desc} For businesses in Bhubaneswar, across Odisha and the rest of India.`}
        parents={[{ name: "Technical Services", path: "/services" }]}
        current={service.short}
        interest={`your ${service.title} service`}
      >
        <Button asChild variant="hero" size="lg">
          <a href="#callback">
            Get a quote <ArrowRight aria-hidden="true" />
          </a>
        </Button>
        <Button asChild variant="hero-outline" size="lg">
          <a href={whatsappUrl(`your ${service.title} service`)} target="_blank" rel="noopener noreferrer">
            Ask on WhatsApp
          </a>
        </Button>
      </PageHero>

      <Section>
        <WithPhoto photo={servicePhotos[service.slug]}>
        <QuickAnswer>
          Aspireedge provides {service.title} from Bhubaneswar, Odisha, India. {service.solution}
        </QuickAnswer>
        </WithPhoto>
      </Section>

      <Section muted>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="reveal bg-card rounded-xl p-8 card-elevated">
            <h2 className="font-heading text-2xl font-bold mb-3">The Problem</h2>
            <p className="text-muted-foreground leading-relaxed">{service.problem}</p>
          </div>
          <div className="reveal bg-card rounded-xl p-8 card-elevated">
            <h2 className="font-heading text-2xl font-bold mb-3">Our Solution</h2>
            <p className="text-muted-foreground leading-relaxed">{service.solution}</p>
          </div>
        </div>
      </Section>

      <Section title="How We Work">
        <Steps steps={serviceProcess} />
      </Section>

      <Section title="Typical Deliverables" subtitle="The exact list is agreed with you before work starts." muted narrow>
        <CheckList items={service.deliverables} />
      </Section>

      <Section title={`${service.short}: Common Questions`} narrow>
        <FaqList faqs={serviceFaqs(service)} />
      </Section>

      <Section id="callback" title="Tell Us What You Need" subtitle="Leave your number and our team will call you about your project." muted>
        <div className="max-w-xl mx-auto bg-card rounded-xl p-6 md:p-8 card-elevated">
          <EnquiryForm callback interest="service" topic={service.title} />
        </div>
      </Section>

      <Section title="Related Services and Learning">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {service.related.map((slug) => {
            const s = findService(slug)!;
            return <LinkCard key={slug} to={`/services/${slug}`} icon={s.icon} title={s.title} desc={s.desc} action="See the service" />;
          })}
          <CourseCard course={course} title={`${course.short} Course`} action="See the course" />
          <LinkCard to={`/internships/${internship.slug}`} icon={internship.icon} title={`${internship.short} Internship`} desc={internship.desc} action="See the internship" />
        </div>
      </Section>
      <ShareButtons title={`${service.title} by Aspireedge, Bhubaneswar`} />
      <Byline />
    </>
  );
};

export default ServiceDetail;
