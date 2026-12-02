// Content collections. Each Markdown file in src/content/writing/ is one article:
// its file name becomes its URL (water-whales.md → /writing/water-whales/), and the
// frontmatter below is checked on every build, so a missing or misspelt field fails
// `npm run build` instead of reaching the site.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    /** The article's title. */
    title: z.string().min(1),
    /** One or two sentences, shown on /writing/, the home page and in search results. */
    summary: z.string().min(1),
    /** Publication date, written as yyyy-mm-dd. */
    date: z.coerce.date(),
    /** Set true to keep an unfinished article off the site. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { writing };
