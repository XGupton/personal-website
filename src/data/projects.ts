// Projects, as shown on /projects/ (all of them) and the home page (the first three).
// Each project is a Markdown file in src/content/projects/; this file turns them into
// tile entries, in display order (frontmatter `order`, lowest first). To add a project,
// add a Markdown file there: nothing here needs to change.
import { getCollection, type CollectionEntry } from 'astro:content';

export interface Project {
  category: string;
  year: string;
  title: string;
  summary: string;
  learned: string[];
  tags: string[];
  href?: string;
}

/** Published project entries (drafts left out), in display order. */
export const getProjectEntries = async (): Promise<CollectionEntry<'projects'>[]> => {
  const entries = await getCollection('projects', ({ data }) => !data.draft);
  return entries.sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title));
};

/** Projects as tile entries, in display order. A project's number and Tetris piece follow this order. */
export const getProjects = async (): Promise<Project[]> =>
  (await getProjectEntries()).map((entry) => ({
    category: entry.data.category,
    year: entry.data.year,
    title: entry.data.title,
    summary: entry.data.summary,
    learned: entry.data.learned,
    tags: entry.data.tags,
    href: `/projects/${entry.id}/`,
  }));

/** True while a value is still bracketed placeholder text, so it can be styled as one. */
export const isPlaceholder = (value: string): boolean => value.startsWith('[');
