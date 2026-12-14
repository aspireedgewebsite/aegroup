/**
 * Blog posts, read from content/blog/*.md (see markdown-plugin.ts for the file format).
 * A post with "draft: true" is left off the blog, the sitemap and search engines. On the live site it can only be
 * opened by someone who has its address. Change it to "draft: false" to publish.
 */
export interface Post {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  date: string;
  updated: string;
  author: string;
  draft: boolean;
  /** Slugs of at least two related courses. */
  courses: string[];
  minutes: number;
  headings: { id: string; text: string }[];
  html: string;
}

const files = import.meta.glob<Post>("/content/blog/*.md", { eager: true, import: "default" });

export const posts: Post[] = Object.values(files).sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
export const publishedPosts = posts.filter((p) => !p.draft);
export const findPost = (slug?: string) => posts.find((p) => p.slug === slug);
