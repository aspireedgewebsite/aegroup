import { Link } from "react-router-dom";
import { Hammer, HeartHandshake, MessageSquare, Scale } from "lucide-react";
import { Byline, PageHero, Section, TodoNote, WithPhoto } from "@/components/PageParts";
import { Button } from "@/components/ui/button";
import { teamLife } from "@/data/site-facts";

const values = [
  { icon: Hammer, title: "Learn by Doing", text: "Our courses and internships are built around projects. We want people to make something, not only watch it being made." },
  { icon: MessageSquare, title: "Plain Words", text: "We explain technology in language that a student or a business owner can follow, and we put the scope, time and cost of a project in writing." },
  { icon: Scale, title: "Honest Promises", text: "We offer placement assistance, not a guaranteed job. If a service or course is not right for someone, we would rather say so." },
  { icon: HeartHandshake, title: "Room for Everyone", text: "Our vision is to help every learner, whatever their background, build a career in technology." },
];

const Culture = () => (
  <>
    <PageHero
      title="Our Culture at Aspireedge"
      lead="How we work with learners, clients and each other, from Bhubaneswar, Odisha."
      parents={[{ name: "About", path: "/about" }]}
      current="Our Culture"
    >
      <Button asChild variant="hero" size="lg">
        <Link to="/careers">Work with us</Link>
      </Button>
      <Button asChild variant="hero-outline" size="lg">
        <Link to="/about">About Aspireedge</Link>
      </Button>
    </PageHero>

    <Section title="What Matters to Us">
      <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {values.map((v) => (
          <div key={v.title} className="reveal bg-card rounded-xl p-8 card-elevated">
            <span className="w-14 h-14 rounded-xl brand-gradient shadow-md flex items-center justify-center mb-4">
              <v.icon className="text-white" size={28} aria-hidden="true" />
            </span>
            <h3 className="font-heading font-semibold text-xl mb-2">{v.title}</h3>
            <p className="text-muted-foreground leading-relaxed">{v.text}</p>
          </div>
        ))}
      </div>
    </Section>

    <Section title="Technology and Teaching Together" muted>
      <WithPhoto photo="study">
      <p className="text-lg text-muted-foreground leading-relaxed">
        Aspireedge builds technology for businesses and teaches technology to learners. Each side helps the other: project work keeps our
        courses practical, and teaching keeps our explanations clear.
      </p>
      <p className="mt-4"><TodoNote of={teamLife} /></p>
      </WithPhoto>
    </Section>
    <Byline />
  </>
);

export default Culture;
