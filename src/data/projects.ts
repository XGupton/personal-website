// Projects shown on the home page ("selected work") and on /projects/.
// The order here is the display order, and sets each project's number and Tetris piece.
//
// TODO(owner): replace the three placeholders with your projects. Fields:
//   category  one or two lowercase words, e.g. 'research', 'tooling'
//   year      e.g. '2026'
//   title     project name
//   summary   one or two sentences: what it is and what it did
//   learned   one or two takeaways, a line each (shown on /projects/)
//   tags      a few lowercase tags
//   href      link to the project's own page (or repo) once it exists. Leave it
//             out until then: the tile shows the title as plain text.
//
// Later these move into a Markdown content collection, one file per project, which
// is also where each project's own page will come from.
export interface Project {
  category: string;
  year: string;
  title: string;
  summary: string;
  learned: string[];
  tags: string[];
  href?: string;
}

export const projects: Project[] = [
  {
    category: '[category]',
    year: '[yyyy]',
    title: '[Project title]',
    summary: '[One or two sentences: what it is and what it did]',
    learned: ['[A takeaway, in a line]', '[A second takeaway]'],
    tags: ['[tag]', '[tag]', '[tag]'],
  },
  {
    category: '[category]',
    year: '[yyyy]',
    title: '[Project title]',
    summary: '[One or two sentences: what it is and what it did]',
    learned: ['[A takeaway, in a line]', '[A second takeaway]'],
    tags: ['[tag]', '[tag]', '[tag]'],
  },
  {
    category: '[category]',
    year: '[yyyy]',
    title: '[Project title]',
    summary: '[One or two sentences: what it is and what it did]',
    learned: ['[A takeaway, in a line]', '[A second takeaway]'],
    tags: ['[tag]', '[tag]', '[tag]'],
  },
];

/** True while a value is still bracketed placeholder text, so it can be styled as one. */
export const isPlaceholder = (value: string): boolean => value.startsWith('[');
