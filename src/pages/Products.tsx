import { Link } from "react-router-dom";
import { Award, BookOpen, ExternalLink, UserCheck } from "lucide-react";
import { Byline, PageHero, QuickAnswer, Section, Steps, TodoNote } from "@/components/PageParts";
import { Button } from "@/components/ui/button";
import { courses, enrollSteps } from "@/data/courses";
import { moreProducts } from "@/data/site-facts";
import { lmsLinkProps } from "@/lib/links";

const parts = [
  { icon: UserCheck, title: "One Account", text: "Register once. Our team reviews your application before your course opens." },
  { icon: BookOpen, title: "Course Materials Online", text: "Open your materials and work through the modules from anywhere with an internet connection." },
  { icon: Award, title: "Certificate", text: "Complete the modules and projects of your course to receive your certificate." },
];

const Products = () => (
  <>
    <PageHero
      title="Aspireedge Learning Platform"
      lead="Our online platform for Aspireedge courses and internships: register, learn and get certified in one place."
      current="Product"
      interest="the Aspireedge learning platform"
    >
      <Button asChild variant="hero" size="lg">
        <a {...lmsLinkProps} data-track="enroll_click" data-label="Product page">
          Open the learning platform <ExternalLink aria-hidden="true" />
        </a>
      </Button>
      <Button asChild variant="hero-outline" size="lg">
        <Link to="/courses">See all {courses.length} courses</Link>
      </Button>
    </PageHero>

    <Section narrow>
      <QuickAnswer>
        The Aspireedge learning platform, at lms.aspireedgegroup.com, is where students register for Aspireedge courses and internships,
        open their materials and complete their modules. It is run by Aspireedge from Bhubaneswar, Odisha, India.
      </QuickAnswer>
    </Section>

    <Section title="What You Can Do on It" muted>
      <div className="grid md:grid-cols-3 gap-6">
        {parts.map((p) => (
          <div key={p.title} className="reveal bg-card rounded-xl p-6 card-elevated text-center">
            <span className="w-14 h-14 rounded-xl brand-gradient shadow-md flex items-center justify-center mx-auto mb-4">
              <p.icon className="text-white" size={28} aria-hidden="true" />
            </span>
            <h3 className="font-heading font-semibold text-lg mb-2">{p.title}</h3>
            <p className="text-muted-foreground leading-relaxed">{p.text}</p>
          </div>
        ))}
      </div>
    </Section>

    <Section title="How It Works">
      <Steps steps={enrollSteps} />
    </Section>

    <Section title="Need a Platform of Your Own?" muted narrow>
      <p className="text-lg text-muted-foreground text-center leading-relaxed">
        Our technical team builds custom portals and applications for businesses and institutes. See our{" "}
        <Link to="/services/software-cloud" className="text-primary underline underline-offset-4">software and cloud services</Link> or our{" "}
        <Link to="/industries/education" className="text-primary underline underline-offset-4">solutions for education</Link>.
      </p>
      <p className="text-center mt-4"><TodoNote of={moreProducts} /></p>
    </Section>
    <Byline />
  </>
);

export default Products;
