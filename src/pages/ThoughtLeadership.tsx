import { Link } from "react-router-dom";
import { Byline, PageHero, Section } from "@/components/PageParts";
import { ShareButtons } from "@/components/Social";
import { Button } from "@/components/ui/button";
import { workshop } from "@/data/site-facts";

const views = [
  {
    title: "Start AI with One Task, Not a Big Programme",
    text: [
      "Many AI projects begin with a wish to \"use AI\" and end without a result that anyone can point to. We think the better start is one task that people repeat every week, such as answering the same customer question or finding a clause in a document.",
      "A small task has a clear owner and a clear test. If the AI helps, you know what to do next. If it does not, you have lost weeks and not a year.",
    ],
    link: { to: "/services/genai-agentic-ai", label: "GenAI and agentic AI services" },
  },
  {
    title: "An AI Agent Needs Limits Before It Needs More Power",
    text: [
      "An agent can search, write and take steps in other software. That makes the question \"what is it allowed to do alone?\" more important than \"which model does it use?\".",
      "We believe that people should approve important decisions, that answers should show their source, and that every agent should have a simple way to hand over to a person.",
    ],
    link: { to: "/industries/enterprises", label: "AI and data for enterprises" },
  },
  {
    title: "Good Data Comes Before Good Models",
    text: [
      "A model learns from the records it is given. When two departments define \"customer\" differently, no algorithm will fix the disagreement.",
      "Cleaning data and agreeing on definitions is slow, quiet work. It also helps on its own: reports become trustworthy even before the first model is built.",
    ],
    link: { to: "/services/data-engineering-bi", label: "Data engineering and BI services" },
  },
  {
    title: "A Project Says More Than a List of Skills",
    text: [
      "AI tools can now write simple code, so knowing the syntax is no longer enough. What still matters is understanding a problem, checking a result and explaining a decision.",
      "That is why we advise learners to finish one real project and be able to explain every part of it, instead of collecting half-finished tutorials.",
    ],
    link: { to: "/internships", label: "Internships with real projects" },
  },
];

const ThoughtLeadership = () => (
  <>
    <PageHero
      title="Thought Leadership: How Aspireedge Sees AI, Data and Skills"
      lead="Short, practical views from our team in Bhubaneswar for business owners, professionals and learners."
      parents={[{ name: "About", path: "/about" }]}
      current="Thought Leadership"
    >
      <Button asChild variant="hero" size="lg">
        <Link to="/contact">Discuss an idea with us</Link>
      </Button>
      <Button asChild variant="hero-outline" size="lg">
        <Link to={workshop.path}>Join the AI Agent workshop</Link>
      </Button>
    </PageHero>
    {views.map((v, i) => (
      <Section key={v.title} muted={i % 2 === 1} narrow>
        <h2 className="font-heading text-3xl font-bold mb-4">{v.title}</h2>
        {v.text.map((p) => (
          <p key={p} className="text-lg text-muted-foreground leading-relaxed mb-4">{p}</p>
        ))}
        <Link to={v.link.to} className="text-primary underline underline-offset-4 font-medium">{v.link.label}</Link>
      </Section>
    ))}
    <ShareButtons title="How Aspireedge sees AI, data and skills" />
    <Byline />
  </>
);

export default ThoughtLeadership;
