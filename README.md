# Aspireedge Group website

The site at https://aspireedgegroup.com. React, TypeScript, Vite and Tailwind. Every page is turned into plain HTML at build time, so search engines and AI tools can read it without running JavaScript.

Vercel publishes every push to `main`.

## Run it

```sh
npm ci
npm run dev      # development, with yellow TODO labels for missing facts
npm run build    # full build into dist/
npm run serve    # serve dist/ with the same redirects and headers as Vercel
npm test
npm run lint
npm run check    # after a build: checks every page and rewrites reports/seo-final-report.md
npm run check -- --external    # also checks links to other sites
```

## Change content

| To change | Edit |
|---|---|
| Address, fees, durations, trainers, leaders, case studies, jobs, testimonials, social links | `src/data/site-facts.ts` |
| Header menu | `src/data/navigation.ts` |
| Industries | `src/data/industries.ts` |
| Courses, internships, services, questions | `src/data/courses.ts`, `internships.ts`, `services.ts`, `faqs.ts` |
| Page titles and descriptions | `src/data/seo.ts` |
| "Last updated" date | `CONTENT_UPDATED` in `src/lib/links.ts` |
| Videos | `src/data/videos.ts` |

Facts we don't have yet are marked `todo("...")`. Replace the whole `todo(...)` with the real value and it appears on the site, in the structured data and in `llms.txt`. Visitors never see a TODO. `reports/todo.md` lists what is left. Never put in guesses or sample reviews.

## Publish a blog post

1. Finish the Markdown file in `content/blog/` and remove every TODO.
2. Change `draft: true` to `draft: false` and set the date.
3. Set `SHOW_BLOG` to `true` in `src/lib/links.ts` for the first post.

Until then, drafts appear only on the dev server. They are not part of the built site.

## Settings

Copy `.env.example` to `.env`, or add the values in Vercel under Settings > Environment Variables and redeploy: contact form key, Google Analytics and Clarity. Without a form key, the forms open WhatsApp with the message filled in.

## After a deployment

`npm run indexnow` tells Bing and Yandex which pages changed.

Marketing documents are in `marketing/`, reports in `reports/`.
