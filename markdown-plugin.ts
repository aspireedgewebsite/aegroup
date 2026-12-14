import path from "node:path";
import { marked } from "marked";
import type { Plugin } from "vite";

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/**
 * Turns blog files into ready-made HTML at build time, so no Markdown code is sent to visitors.
 * Each file starts with "key: value" lines between two --- lines:
 * title, seoTitle (50-60 characters), description (140-160), date, updated, author, draft, courses (comma separated).
 */
export const markdownPlugin = (): Plugin => {
  let building = false;
  return {
  name: "aspireedge-markdown",
  enforce: "pre",
  configResolved(config) {
    building = config.command === "build";
  },
  transform(source, id) {
    if (!id.endsWith(".md")) return;
    const match = source.replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    if (!match) this.error(`${id} must start with a --- block`);
    const meta = Object.fromEntries(
      match![1].split("\n").map((line) => {
        const i = line.indexOf(":");
        return [line.slice(0, i).trim(), line.slice(i + 1).trim()];
      }),
    );
    for (const key of ["title", "seoTitle", "description", "date", "updated", "author", "draft", "courses"])
      if (!meta[key]) this.error(`${id} is missing "${key}"`);

    const headings: { id: string; text: string }[] = [];
    const html = (marked.parse(match![2], { async: false }) as string).replace(/<h2>([\s\S]*?)<\/h2>/g, (_m, inner: string) => {
      const text = inner.replace(/<[^>]+>/g, "").replace(/&#39;/g, "'").replace(/&amp;/g, "&");
      const anchor = slugify(text);
      headings.push({ id: anchor, text });
      return `<h2 id="${anchor}">${inner}</h2>`;
    });
    const words = match![2].split(/\s+/).length;
    const post = {
      ...meta,
      slug: path.basename(id, ".md"),
      draft: meta.draft !== "false",
      courses: meta.courses.split(",").map((c) => c.trim()),
      minutes: Math.max(1, Math.round(words / 200)),
      headings,
      html,
    };
    // Drafts never reach the live site, only the dev server and the tests
    return { code: `export default ${building && post.draft ? "null" : JSON.stringify(post)}`, map: null };
  },
  };
};
