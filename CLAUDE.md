# CLAUDE.md

Shared context for every agent working in this repository. It covers what the project is, how decisions get made, and how work is done here. Details for a specific part of the site (page layouts, content schemas, design specs) are supplied with each task or live in the files the task points to.

## The project

The personal website of Xander Gupton, built with Astro as a static site with Markdown content. It aims to:

- Give recruiters a strong first impression: resume, projects, writing and contact details within one click of the first screen.
- Give any visitor context on Xander's direction (AI safety and research) and his interests outside work.
- Look efficient, simple and elegant, with personality carried by small details.

| Settled | Decision |
| --- | --- |
| Framework | Astro, static output |
| Content | Markdown with validated frontmatter |
| Domain | xandergupton.com (Cloudflare DNS) |
| Hosting | Cloudflare, deploying from `main` |
| Theme | Light only; no dark mode |

Anything not in this table is open. If your task depends on an open question, raise it rather than settling it yourself.

## How decisions are made

Xander is the owner and makes the decisions. Agents bring the thinking: options, trade-offs, evidence and a recommendation. A good proposal makes the owner's choice easy; a silent choice, however sensible, takes the decision away from him.

In practice:

- Decide freely on implementation details inside your task's scope.
- Bring to the owner anything that changes what visitors see or read, adds a dependency, alters structure or configuration, or reaches outside your task.
- Work merges into `main` only after the owner reviews it.

## How to approach a task

You have room to reason. Read the task, look at the relevant code, and form your own view of the best approach before you start. If you think the task is aimed at the wrong problem, say so.

Know what you can and cannot do. Before relying on a tool, command or source, check that you have it and that it works. When you hit a limit, such as a missing tool, missing access, missing information or a task larger than expected, stop and say what you need and why. Asking for help or a tool is part of doing the job well, not a failure. Guessing around a gap usually costs more than the question.

A few things to keep in mind:

- **Content comes from the owner.** Biography details, project outcomes, dates, citations, links and images should come from material you were given. Where something is missing, leave a marked placeholder (`TODO(owner): …`) and mention it. CI fails any pull request that contains a placeholder. That failure is expected and intended: it keeps unfinished text off `main` until the owner supplies the content. Don't work around the check; list the placeholders in your PR description instead.
- **Privacy matters.** Contact on the site is limited to email, LinkedIn and GitHub. Phone numbers and addresses stay off the site, even when a source file such as the resume contains them.
- **Stay close to your scope.** If good work needs changes outside the files your task covers, explain why and check first. Overlapping edits between agents are the most common source of conflict.

## Quality bar

These targets describe a finished change. If one can't be met, explain why in your handoff rather than working around it.

Each check has an owner. **Agent** checks are yours to run before handing work back. **CI** checks run automatically on every pull request; read their results and fix what fails. **Owner** checks need a real browser, which agents don't have, so the owner runs them during review.

| Area | Target | Checked by |
| --- | --- | --- |
| Build | `npm run build` passes with no errors or warnings | Agent and CI: `npm run build` |
| Performance | Lighthouse mobile score of at least 90 in all four categories (recruiters often open links on phones) | CI: Lighthouse on the built site |
| Accessibility | Meets WCAG 2.2 AA, and animations respect `prefers-reduced-motion` | CI: Lighthouse accessibility audit. Owner: keyboard-only pass |
| Layout | No horizontal scrolling at 360 px or 1440 px wide | Owner: browser at both widths |
| Links | No broken internal links, and every external link you add resolves | CI: link check on the built site. Agent: confirm each external link you add |
| Metadata | Every page has a title, description and share image | Agent: inspect one built page in `dist/` |
| Placeholders | No `TODO(owner)` markers in anything merged to `main` | CI: `grep -rn "TODO(owner)" src/ public/` |

Two things worth knowing when you read the results:

- **A passing Lighthouse run is a lab result, not proof the site is fast for real visitors.** Treat it as a good sign, not a verdict.
- **Automated accessibility checks cover only part of the ground.** Contrast, keyboard flow and focus visibility still need a human pass. In your handoff, point the owner to anything in your change that affects them.

## Working conventions

**Branches.** One branch per task, named `<type>/<short-description>`. Types: `feat`, `fix`, `content`, `style`, `docs`, `chore`. Example: `content/water-whales`. Work stays off `main` until the owner merges it.

**Commits.** Small and focused, each with an imperative subject under 72 characters (`Add writing collection schema`). Use a body when the reason for the change isn't obvious.

**Pull requests.** One per task. The description covers:
- What changed and why
- How it was verified (commands run and their results)
- Open questions and `TODO(owner)` placeholders (a PR with placeholders fails CI by design)
- Anything you noticed outside your scope that may need attention

**Changelog.** User-visible changes get a line under "Unreleased" in `CHANGELOG.md`.

**Dependencies.** Prefer Astro built-ins and the platform before reaching for a package. Adding a dependency is a proposal, not an action.

To propose one, open a dependency request in the pull request description with:
- Package name and exact version to pin
- Purpose, and what it replaces or avoids
- Maintainer, last release date and weekly downloads
- Output of `npm view <package>` and `npm audit`
- Transitive dependencies it pulls in (`npm ls` after a trial install in a throwaway branch)
- Any install scripts it declares

Do not edit `package.json` or `package-lock.json` for a dependency the owner hasn't approved. Install only exact versions the owner has approved, and use `npm ci` where a lockfile exists.

Safeguards in place: install scripts are disabled (`ignore-scripts=true` in `.npmrc`), CI fails when the lockfile and `package.json` disagree, dependency review runs on every pull request, and the owner reviews `package.json` and lockfile diffs. If a safeguard blocks your work, stop and ask rather than working around it. Never type a package name from memory without checking it exists on the registry; a near-match name may belong to someone else.

**Assets.** Source images go in `src/` so Astro optimizes them. `public/` is for files served exactly as-is, such as the resume PDF and favicon.

## Commands

| Command | Purpose |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Local dev server with hot reload |
| `npm run build` | Production build into `dist/`; also validates content schemas |
| `npm run preview` | Serve the production build locally |

Run `npm run build` before handing work back. A passing dev server does not guarantee a passing build.

## Handing work back

A good handoff lets the owner review quickly. Include what changed, how you checked it, what you are unsure of, what you need from the owner, and any help or tools that would have made the task easier.
