import { Link, useParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";
import FaqList from "@/components/FaqList";
import { Byline, CheckList, CompareTable, FactTable, LinkCard, PageHero, QuickAnswer, Section, Steps } from "@/components/PageParts";
import { PageVideos, ShareButtons, TrustSignals } from "@/components/Social";
import { Button } from "@/components/ui/button";
import { comparisons, enrollSteps, findCourse } from "@/data/courses";
import { courseFaqs, list } from "@/data/faqs";
import { findInternship } from "@/data/internships";
import { findService } from "@/data/services";
import { courseFacts, known, office } from "@/data/site-facts";
import { lmsLinkProps, whatsappUrl } from "@/lib/links";
import NotFound from "./NotFound";

const CourseDetail = () => {
  const course = findCourse(useParams().slug);
  if (!course) return <NotFound />;

  const name = `${course.short} Course`;
  const facts = courseFacts[course.slug];
  const syllabus = known(facts.syllabusUrl);
  const internship = findInternship(course.internship);
  const service = findService(course.service);
  const tables = comparisons.filter((t) => t.slugs.includes(course.slug));
  const enroll = (
    <Button asChild variant="hero" size="lg">
      <a {...lmsLinkProps} data-track="enroll_click" data-label={name}>
        Enroll in the {name} <ArrowRight aria-hidden="true" />
      </a>
    </Button>
  );

  return (
    <>
      <PageHero
        title={`${name} in Bhubaneswar & Online — Aspireedge`}
        lead={`${course.desc} For ${course.audience[0][0].toLowerCase()}${course.audience[0].slice(1)}, and anyone ready to learn by doing.`}
        parents={[{ name: "Courses", path: "/courses" }]}
        current={course.short}
        interest={`the ${course.short} course`}
      >
        {enroll}
        <Button asChild variant="hero-outline" size="lg">
          <a href="#callback">Request a callback</a>
        </Button>
      </PageHero>

      <Section narrow>
        <QuickAnswer>
          The Aspireedge {name} covers {list(course.topics.map(([t]) => t))}. It is run by Aspireedge in Bhubaneswar, Odisha,
          through an online learning platform, and includes hands-on projects and a certificate when you complete it.
        </QuickAnswer>
        <div className="mt-12">
          <h2 className="font-heading text-3xl font-bold mb-4">Overview</h2>
          <p className="text-muted-foreground leading-relaxed text-lg">{course.about}</p>
        </div>
      </Section>

      <Section title={`What You'll Learn in ${course.short}`} muted>
        <ul className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {course.topics.map(([topic, text]) => (
            <li key={topic} className="reveal bg-card rounded-xl p-6 card-elevated">
              <h3 className="font-heading font-semibold text-lg mb-2">{topic}</h3>
              <p className="text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Who This Course Is For" narrow>
        <CheckList items={course.audience} />
        <p className="text-muted-foreground leading-relaxed mt-8">
          People with these skills work in roles such as {list(course.roles)}. What you go on to do depends on your practice,
          projects and experience.
        </p>
      </Section>

      <Section title="How Enrolment Works" muted>
        <Steps steps={enrollSteps} />
        <div className="text-center mt-10">{enroll}</div>
      </Section>

      <Section title="Duration, Fee and Syllabus" narrow>
        <FactTable
          rows={[["Duration", facts.duration], ["Mode", facts.mode], ["Fee", facts.fee], ["Syllabus", facts.syllabusUrl]]}
        />
        <p className="text-muted-foreground leading-relaxed text-center">
          Batches change through the year. For the current fee, duration, timings and full syllabus,{" "}
          <a
            href={whatsappUrl(`the ${course.short} course. Please share the fee, duration and syllabus`)}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline underline-offset-4"
          >
            ask us on WhatsApp
          </a>
          {syllabus && (
            <>
              {" "}
              or <a href={syllabus} className="text-primary underline underline-offset-4">download the {course.short} syllabus</a>
            </>
          )}
          .
        </p>
      </Section>

      {tables.map((t) => (
        <Section key={t.title} title={t.title} subtitle="A quick comparison to help you choose." muted>
          <CompareTable {...t} />
        </Section>
      ))}

      <PageVideos />
      <TrustSignals />

      <Section title={`${course.short} Course: Common Questions`} narrow>
        <FaqList faqs={courseFaqs(course)} />
        <p className="mt-6 text-center">
          <Link to="/faq" className="text-primary underline underline-offset-4">
            See all questions about Aspireedge
          </Link>
        </p>
      </Section>

      <Section id="callback" title="Request a Callback" subtitle="Leave your number and our team will call you about this course." muted>
        <div className="max-w-xl mx-auto bg-card rounded-xl p-6 md:p-8 card-elevated">
          <EnquiryForm callback interest="course" topic={name} />
        </div>
      </Section>

      <Section title="Related Courses, Internship and Service">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {internship && (
            <LinkCard to={`/internships/${internship.slug}`} icon={internship.icon} title={`${internship.short} Internship`} desc={internship.desc} action="See the internship" />
          )}
          {service && (
            <LinkCard to={`/services/${service.slug}`} icon={service.icon} title={service.title} desc={service.desc} action="See the service" />
          )}
          {course.related.map((slug) => {
            const c = findCourse(slug)!;
            return <LinkCard key={slug} to={`/courses/${slug}`} icon={c.icon} title={`${c.short} Course`} desc={c.desc} action="See the course" />;
          })}
        </div>
        {known(office.googleReviewUrl) && (
          <p className="mt-10 text-center">
            Finished this course?{" "}
            <a href={known(office.googleReviewUrl)} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">
              Review Aspireedge on Google
            </a>
          </p>
        )}
      </Section>
      <ShareButtons title={`${name} at Aspireedge, Bhubaneswar`} />
      <Byline />
    </>
  );
};

export default CourseDetail;
