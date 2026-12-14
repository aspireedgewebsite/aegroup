import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const popular = [
  { name: "Technical Services", path: "/services" },
  { name: "AI & ML Course", path: "/courses/ai-machine-learning" },
  { name: "Data Science Course", path: "/courses/data-science" },
  { name: "Full Stack Python Course", path: "/courses/full-stack-python" },
  { name: "AI Agent Workshop", path: "/workshops/build-your-first-ai-agent" },
  { name: "Internships", path: "/internships" },
];

const NotFound = () => (
  <div className="flex min-h-screen items-center justify-center bg-muted px-4 pt-24 pb-16">
    <div className="text-center max-w-xl w-full">
      <p className="font-heading text-6xl font-bold text-primary mb-4" aria-hidden="true">
        404
      </p>
      <h1 className="font-heading text-3xl font-bold mb-4">We can't find that page</h1>
      <p className="mb-8 text-lg text-muted-foreground">It may have moved. Search our courses or try one of these pages.</p>
      <form action="/courses" method="get" role="search" className="flex gap-3 mb-8">
        <Input type="search" name="q" aria-label="Search courses" placeholder="Search courses" className="h-12 text-base md:text-base" />
        <Button type="submit">Search</Button>
      </form>
      <ul className="flex flex-wrap justify-center gap-3 mb-8">
        {popular.map((p) => (
          <li key={p.path}>
            <Link to={p.path} className="inline-flex items-center h-12 px-5 rounded-full border border-border bg-card font-medium hover:border-primary hover:text-primary">
              {p.name}
            </Link>
          </li>
        ))}
      </ul>
      <Link to="/" className="text-primary underline underline-offset-4">Go to the homepage</Link> or{" "}
      <Link to="/contact" className="text-primary underline underline-offset-4">contact Aspireedge</Link>
    </div>
  </div>
);

export default NotFound;
