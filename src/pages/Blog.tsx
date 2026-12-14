import { Link } from "react-router-dom";
import { PageHero, Section } from "@/components/PageParts";
import { Button } from "@/components/ui/button";
import { posts, publishedPosts } from "@/data/blog";
import { formatDate } from "@/lib/links";

/** Drafts are listed on the dev server only. */
const shown = import.meta.env.DEV ? posts : publishedPosts;

const Blog = () => (
  <>
    <PageHero
      title="Aspireedge Blog: AI, Data and Career Guides"
      lead="Plain-language guides for students, freshers and professionals in Odisha and beyond."
      current="Blog"
    >
      <Button asChild variant="hero" size="lg">
        <Link to="/courses">Explore our courses</Link>
      </Button>
    </PageHero>
    <Section>
      {shown.length ? (
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {shown.map((p) => (
            <li key={p.slug}>
              <Link to={`/blog/${p.slug}`} className="h-full block bg-card rounded-xl p-6 card-elevated">
                {p.draft && <span className="inline-block rounded bg-yellow-200 text-black text-sm px-2 py-0.5 mb-2">Draft</span>}
                <h2 className="font-heading font-semibold text-xl mb-2">{p.title}</h2>
                <p className="text-muted-foreground mb-4">{p.description}</p>
                <p className="text-muted-foreground">
                  {formatDate(p.date)} · {p.minutes} min read
                </p>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-center text-lg text-muted-foreground">
          Our first guides are on their way. Until then, see the{" "}
          <Link to="/faq" className="text-primary underline underline-offset-4">Aspireedge FAQ</Link>.
        </p>
      )}
    </Section>
  </>
);

export default Blog;
