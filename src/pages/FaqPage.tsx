import { Link } from "react-router-dom";
import FaqList from "@/components/FaqList";
import { Byline, PageHero, Section, Steps } from "@/components/PageParts";
import { Button } from "@/components/ui/button";
import { enrollSteps } from "@/data/courses";
import { allFaqs } from "@/data/faqs";

const FaqPage = () => (
  <>
    <PageHero
      title="Aspireedge: Frequently Asked Questions"
      lead="Short, direct answers about our courses, internships, workshop and services in Bhubaneswar, Odisha."
      current="FAQ"
    >
      <Button asChild variant="hero" size="lg">
        <Link to="/contact">Ask us a question</Link>
      </Button>
    </PageHero>
    <Section title="Questions and Answers" narrow>
      <FaqList faqs={allFaqs} open />
    </Section>
    <Section title="How to Enroll in an Aspireedge Course" muted>
      <Steps steps={enrollSteps} />
      <p className="text-center mt-10">
        <Link to="/courses" className="text-primary underline underline-offset-4">
          Compare all Aspireedge courses
        </Link>
      </p>
    </Section>
    <Byline />
  </>
);

export default FaqPage;
