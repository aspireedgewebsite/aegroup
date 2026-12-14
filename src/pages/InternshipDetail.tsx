import { useParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";
import FaqList from "@/components/FaqList";
import { Byline, CheckList, CourseCard, FactTable, LinkCard, PageHero, QuickAnswer, Section, WithPhoto } from "@/components/PageParts";
import { ShareButtons } from "@/components/Social";
import { Button } from "@/components/ui/button";
import { findCourse } from "@/data/courses";
import { coreFaqs, list } from "@/data/faqs";
import { findInternship, internshipBenefits } from "@/data/internships";
import { internshipPhotos } from "@/data/photos";
import { findService } from "@/data/services";
import { internshipFacts } from "@/data/site-facts";
import { lmsLinkProps, whatsappUrl } from "@/lib/links";
import NotFound from "./NotFound";

const InternshipDetail = () => {
  const internship = findInternship(useParams().slug);
  if (!internship) return <NotFound />;

  const name = `${internship.short} Internship`;
  const facts = internshipFacts[internship.slug];
  const service = findService(internship.service);
  const apply = (
    <Button asChild variant="hero" size="lg">
      <a {...lmsLinkProps} data-track="apply_click" data-label={name}>
        Apply for the {name} <ArrowRight aria-hidden="true" />
      </a>
    </Button>
  );

  return (
    <>
      <PageHero
        title={`${name} in Bhubaneswar & Online - Aspireedge`}
        lead={`${internship.desc} For students and freshers who want real experience.`}
        parents={[{ name: "Internships", path: "/internships" }]}
        current={internship.short}
        interest={`the ${internship.short} internship`}
      >
        {apply}
        <Button asChild variant="hero-outline" size="lg">
          <a href="#callback">Request a callback</a>
        </Button>
      </PageHero>

      <Section>
        <WithPhoto photo={internshipPhotos[internship.slug]}>
        <QuickAnswer>
          The Aspireedge {name} gives you real project work in {list(internship.skills.slice(0, 3))}, with mentorship, a
          certificate and placement assistance. Aspireedge is based in Bhubaneswar, Odisha, and offers remote and hybrid options.
        </QuickAnswer>
        </WithPhoto>
      </Section>

      <Section title="What You'll Do" muted narrow>
        <CheckList items={internship.tasks} />
      </Section>

      <Section title="Skills You'll Use" narrow>
        <ul className="flex flex-wrap justify-center gap-3">
          {internship.skills.map((s) => (
            <li key={s} className="rounded-full border border-border bg-card px-5 py-3 font-medium">
              {s}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="What Every Intern Gets" muted narrow>
        <CheckList items={internshipBenefits} />
      </Section>

      <Section title="Duration, Eligibility and Stipend" narrow>
        <FactTable
          rows={[["Duration", facts.duration], ["Mode", facts.mode], ["Eligibility", facts.eligibility], ["Stipend", facts.stipend]]}
        />
        <p className="text-muted-foreground leading-relaxed text-center mb-8">
          For the next start date, duration, eligibility and stipend details,{" "}
          <a
            href={whatsappUrl(`the ${internship.short} internship. Please share the duration, eligibility and stipend`)}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline underline-offset-4"
          >
            ask us on WhatsApp
          </a>
          .
        </p>
        <div className="text-center">{apply}</div>
      </Section>

      <Section title="Internship Questions" muted narrow>
        <FaqList faqs={[coreFaqs.internships, coreFaqs.placement]} />
      </Section>

      <Section id="callback" title="Request a Callback" subtitle="Leave your number and our team will call you about this internship.">
        <div className="max-w-xl mx-auto bg-card rounded-xl p-6 md:p-8 card-elevated">
          <EnquiryForm callback interest="internship" topic={name} />
        </div>
      </Section>

      <Section title="Prepare With a Matching Course" muted>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {internship.courses.map((slug) => {
            const c = findCourse(slug)!;
            return <CourseCard key={slug} course={c} title={`${c.short} Course`} action="See the course" />;
          })}
          {service && (
            <LinkCard to={`/services/${service.slug}`} icon={service.icon} title={service.title} desc={service.desc} action="See the service" />
          )}
        </div>
      </Section>
      <ShareButtons title={`${name} at Aspireedge, Bhubaneswar`} />
      <Byline />
    </>
  );
};

export default InternshipDetail;
