# Changelog

All notable changes to this site are recorded here.

## Unreleased

- Repository setup: contributor conventions, CI checks and dependency safeguards.
- Astro scaffold: base layout and a placeholder home page.
- Favicon added, so the browser no longer requests a missing icon.
- Home page design ("Field notes"): headshot slot, numbered project list, writing list, résumé and contact buttons.
- Site header with Tetris T-piece mark and navigation (work, writing, beyond work); site footer with contact links.
- Self-hosted Newsreader and JetBrains Mono fonts (Latin subsets).
- Tetris T-piece favicon, Apple touch icon and default share image.
- Projects page (/projects/): two-column grid of project tiles with number, Tetris piece, summary, what was learned and tags.
- Header and footer share one 960px frame on every page; the home page keeps its narrower reading column.
- Navigation: "work" renamed to "projects" and now links to /projects/; the nav list lives in one file and marks the current page.
- Home page: "all projects" link under selected work.
- Writing page (/writing/): newsfeed of articles grouped by year, each with date, read time, linked title, summary and a "read more" link.
- Navigation: "writing" now links to /writing/; home page has an "all writing" link, and its writing list shares the same data.
- Writing collection: articles are Markdown files in src/content/writing/ with checked frontmatter (title, summary, date, draft); read time is worked out from length.
- First article migrated: "Water Whales: AI Data Centers and Water Usage" (/writing/water-whales/), with a Works Cited list and marked spaces for its three images.
- Article page template: date, read time, title, byline, body text styles, T-piece end mark and a link back to all writing.
- About page (/about/): short bio, interests outside work, values and contact links; replaces the planned "beyond work" page in the navigation.
- Project pages: projects are now Markdown files in src/content/projects/ with checked frontmatter, each with its own page (/projects/<name>/): a short description, one demo clip, contributions and key takeaways; /projects/ and the home page list them from there.
- First project page: "Trip Planner" (/projects/trip-planner/), with marked spaces for the demo clip, contributions and takeaways.
- Shared body-text styles for articles and project pages (src/styles/prose.css), adding tables, inline code, wide figures and video.
- Home page: headshot added (optimized from src/assets/headshot.jpg).
- Labels (section headings, categories, tags, metadata lines) now show text as written instead of forcing lowercase.
- About page: photo added (cropped to landscape, from src/assets/about.jpg); résumé button fixed (it pointed at /about/resume.pdf).
- Email: buttons and the footer link now copy the address to the clipboard instead of opening a mail app.
- Second project page: "Company Management" (/projects/company-management/), with a marked space for its demo clip.
- Project pages: the demo clip is optional; a project without one (Company Management) shows no demo area.
