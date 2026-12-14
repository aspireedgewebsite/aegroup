import { useParams } from "react-router-dom";
import { Byline, LinkCard, PageHero, Section } from "@/components/PageParts";
import { ShareButtons } from "@/components/Social";
import { Sparkles } from "lucide-react";
import { findPost, publishedPosts } from "@/data/blog";
import { findCourse } from "@/data/courses";
import { workshop } from "@/data/site-facts";
import { formatDate } from "@/lib/links";
import NotFound from "./NotFound";

const BlogPost = () => {
  const post = findPost(useParams().slug);
  if (!post) return <NotFound />;
  const related = publishedPosts
    .filter((p) => p.slug !== post.slug && p.courses.some((c) => post.courses.includes(c)))
    .slice(0, 3);

  return (
    <>
      <PageHero
        title={post.title}
        lead={`${post.author} · ${formatDate(post.date)} · ${post.minutes} min read`}
        parents={[{ name: "Blog", path: "/blog" }]}
        current={post.title}
      />
      <article className="container mx-auto max-w-3xl px-4 py-14">
        <nav aria-label="On this page" className="rounded-xl bg-muted p-6 mb-10">
          <h2 className="font-heading font-semibold text-lg mb-3">On this page</h2>
          <ul className="space-y-1">
            {post.headings.map((h) => (
              <li key={h.id}>
                <a href={`#${h.id}`} className="inline-block py-1.5 text-primary underline underline-offset-4">
                  {h.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        {/* Our own Markdown files, converted at build time */}
        <div className="rich-text" dangerouslySetInnerHTML={{ __html: post.html }} />
      </article>

      <Section title="Learn This With Aspireedge" muted>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {post.courses.map((slug) => {
            const c = findCourse(slug)!;
            return <LinkCard key={slug} to={`/courses/${slug}`} icon={c.icon} title={`${c.short} Course`} desc={c.desc} action="See the course" />;
          })}
          <LinkCard to={workshop.path} icon={Sparkles} title="AI Agent Workshop" desc={`Live on ${workshop.dateText}. ₹${workshop.price}.`} action="See the workshop" />
        </div>
      </Section>

      {related.length > 0 && (
        <Section title="Related Guides">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((p) => (
              <LinkCard key={p.slug} to={`/blog/${p.slug}`} icon={Sparkles} title={p.title} desc={p.description} action="Read the guide" />
            ))}
          </div>
        </Section>
      )}
      <ShareButtons title={post.title} />
      <Byline updated={post.updated} />
    </>
  );
};

export default BlogPost;
