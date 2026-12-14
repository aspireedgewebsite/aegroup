import { Link } from "react-router-dom";
import FaqList from "@/components/FaqList";
import { Byline, CourseCard, Nap, PageHero, QuickAnswer, Section, TodoNote, WithPhoto } from "@/components/PageParts";
import { Button } from "@/components/ui/button";
import { courseCategories, courses } from "@/data/courses";
import { coreFaqs } from "@/data/faqs";
import { known, office, trust } from "@/data/site-facts";
import { lmsLinkProps } from "@/lib/links";

const Bhubaneswar = () => {
  const colleges = known(trust.studentColleges);
  return (
    <>
      <PageHero
        title="AI, Data Science & Coding Courses in Bhubaneswar - Aspireedge"
        lead="For students, freshers and working professionals in Bhubaneswar and across Odisha who want practical skills in technology."
        current="Bhubaneswar"
        interest="courses in Bhubaneswar"
      >
        <Button asChild variant="hero" size="lg">
          <a {...lmsLinkProps} data-track="enroll_click" data-label="Bhubaneswar page">
            Enroll online
          </a>
        </Button>
        <Button asChild variant="hero-outline" size="lg">
          <Link to="/contact">Talk to our Bhubaneswar team</Link>
        </Button>
      </PageHero>

      <Section>
        <WithPhoto photo={"study"}>
        <QuickAnswer>
          Aspireedge is based in Bhubaneswar, Odisha, and offers {courses.length} courses in AI, data, software, cloud, business and
          design. Lessons run on our online learning platform, so you can study from any part of the city or the state, with a local team
          to call or message.
        </QuickAnswer>
        <div className="mt-10 space-y-4 text-muted-foreground leading-relaxed">
          <p>
            Bhubaneswar is Odisha's capital and one of its main centres for education and IT. Many people here study or work during the
            day, so our courses run online, with no need to travel across the city.
          </p>
          <p>
            If you prefer to talk before you choose, our Bhubaneswar team can explain the courses, help you compare them and answer
            questions about batches and fees.
          </p>
          {colleges && <p>Our students come from colleges including {colleges.join(", ")}.</p>}
          <TodoNote of={trust.studentColleges} />
        </div>
        </WithPhoto>
      </Section>

      {courseCategories.map((category, i) => (
        <Section key={category} title={`${category} Courses in Bhubaneswar`} muted={i % 2 === 0}>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses
              .filter((c) => c.category === category)
              .map((c) => (
                <CourseCard key={c.slug} course={c} title={`${c.short} Course`} />
              ))}
          </div>
        </Section>
      ))}

      <Section title="Contact Us in Bhubaneswar" narrow muted={false}>
        <Nap className="text-center text-lg" />
        <p className="text-center text-lg text-muted-foreground mt-4">{office.hoursText}</p>
        <p className="mt-6 text-center">
          Looking for experience as well as a course? See our{" "}
          <Link to="/internships" className="text-primary underline underline-offset-4">internships with a certificate</Link>. Running a
          business? See our <Link to="/services" className="text-primary underline underline-offset-4">technical services in Bhubaneswar</Link>.
        </p>
      </Section>

      <Section title="Local Questions" muted narrow>
        <FaqList faqs={[coreFaqs.where, coreFaqs.bhubaneswar, coreFaqs.online]} />
      </Section>
      <Byline />
    </>
  );
};

export default Bhubaneswar;
