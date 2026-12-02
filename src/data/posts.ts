// Writing, as listed on /writing/ (all of it) and the home page (the latest three).
// Articles live as Markdown files in src/content/writing/; this file turns them into
// list entries, newest first. To add an article, add a Markdown file there: nothing
// here needs to change.
import { getCollection, type CollectionEntry } from 'astro:content';

export interface Post {
  /** yyyy-mm-dd */
  date: string;
  title: string;
  summary: string;
  /** Read time in minutes, worked out from the article's length. */
  minutes: number;
  href: string;
}

/** Average adult silent reading speed for non-fiction, in words per minute. */
const WORDS_PER_MINUTE = 230;

/** Read time from the article's Markdown, leaving out the Works Cited section, HTML comments and tags. */
export const readingMinutes = (body: string | undefined): number => {
  const text = (body ?? '')
    .replace(/<section class="works-cited">[\s\S]*$/, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ');
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
};

const toPost = (entry: CollectionEntry<'writing'>): Post => ({
  date: entry.data.date.toISOString().slice(0, 10),
  title: entry.data.title,
  summary: entry.data.summary,
  minutes: readingMinutes(entry.body),
  href: `/writing/${entry.id}/`,
});

/** Published articles (drafts left out), newest first. */
export const getPosts = async (): Promise<Post[]> => {
  const entries = await getCollection('writing', ({ data }) => !data.draft);
  return entries
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
    .map(toPost);
};

/** "May 2, 2025" from "2025-05-02". */
export const formatDate = (date: string): string => {
  const [y, m, d] = date.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
};

/** The year a post belongs to, for the year headings on /writing/. */
export const yearOf = (date: string): string => date.slice(0, 4);
