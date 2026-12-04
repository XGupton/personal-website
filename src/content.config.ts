// Content collections. Each Markdown file is one entry: its file name becomes its URL
// (water-whales.md → /writing/water-whales/, trip-planner.md → /projects/trip-planner/),
// and the frontmatter below is checked on every build, so a missing or misspelt field
// fails `npm run build` instead of reaching the site.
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

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    /** The project's name. */
    title: z.string().min(1),
    /** One or two sentences: what it is and what it did. Shown on tiles and in search results. */
    summary: z.string().min(1),
    /** One or two lowercase words, e.g. 'full stack', 'research'. */
    category: z.string().min(1),
    /** When it happened, e.g. '2024' or 'Fall 2024'. */
    year: z.coerce.string(),
    /** One to three takeaways, a line each: shown on the tile and at the top of the project page. */
    learned: z.array(z.string().min(1)).min(1).max(3),
    /** A few lowercase tags. */
    tags: z.array(z.string()).default([]),
    /** Optional facts, shown on one line under the title. */
    role: z.string().optional(),
    team: z.string().optional(),
    context: z.string().optional(),
    stack: z.array(z.string()).default([]),
    /**
     * The demo shown near the top of the project page: a short video (.mp4 or .webm,
     * recommended) or a GIF, in public/ and given by its path, e.g.
     * '/projects/trip-planner/demo.mp4'. Leave it out for a project with no demo.
     */
    media: z
      .object({
        src: z.string().startsWith('/'),
        /** What the clip shows, for screen readers and as the caption. */
        caption: z.string().min(1),
        /** Optional still image shown before a video plays, also from public/. */
        poster: z.string().startsWith('/').optional(),
      })
      .optional(),
    /** External links, e.g. a repository. */
    links: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
    /** Display order on /projects/ and the home page: lower comes first. */
    order: z.number().default(100),
    /** Set true to keep an unfinished project off the site. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { writing, projects };
