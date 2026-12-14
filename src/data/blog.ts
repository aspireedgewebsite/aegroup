/**
 * Blog posts, read from content/blog/*.md (see markdown-plugin.ts for the file format).
 * A post with "draft: true" is shown on the dev server only and is not part of the built site. Change it to "draft: false" to publish.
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

const files = import.meta.glob<Post | null>("/content/blog/*.md", { eager: true, import: "default" });

export const posts: Post[] = Object.values(files)
  .filter((p): p is Post => p !== null)
  .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
export const publishedPosts = posts.filter((p) => !p.draft);
export const findPost = (slug?: string) => posts.find((p) => p.slug === slug);
