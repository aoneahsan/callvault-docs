# CallVault Documentation Site Guide

**Last Updated:** 2026-12-18

<!-- fleet:node-26-14-0 v1 --> Node 26.14.0 LTS (.nvmrc), packages latest — 2026-12-02


| Context | Value |
|---|---|
| Last optimized | 2026-11-06 |
| Next routine optimization eligible | 2026-12-06 |
| Guide bytes | 4,674 B |
| Covered subtree | Public Docusaurus repository; dependencies and generated site output excluded |
| Method | Compact repository router with public product facts resolved from approved sources |
| Fleet record | `/home/ahsan/Documents/01-code/docs/tracking/project-context-budget-tracker.json` |
This public repository builds the CallVault Docusaurus documentation site. `CLAUDE.md` and `AGENTS.md`
are mirrors; read only the file native to the active agent. Product source and internal engineering records
live in the sibling `../callvault/` repository.

## Start narrowly

Read README headings, then the smallest relevant documentation page, blog post, configuration file, or CSS
section. Consult the sibling app's `docs/PROJECT-CONTEXT.md` only when a product fact is not established in
this repository. Never preload all pages or the app's internal planning set.

| Path | Purpose |
|---|---|
| `docs/` | User, admin, architecture, getting-started, and reference source pages |
| `blog/` | Release announcements and feed source |
| `src/css/custom.css` | Brand theme |
| `src/pages/sitemap.tsx`, `src/pages/feed.tsx` | Human `/sitemap` and `/feed` pages, fed by the `callvault-discovery` plugin data |
| `static/` | Source images, CNAME, robots, and llms files |
| `src/components/MoreFromZaions/`, `src/theme/Footer/`, `src/pages/ecosystem.tsx`, `src/data/ecosystem.json` | "More from Zaions" above every footer and `/ecosystem/`, from the vendored roster (never CallVault) |
| `src/plugins/home-contract.mts` | Docs-home rules of `yarn seo:contract` (words, Start here, guides, FAQPage, footer links, ecosystem, "No third-party ads") |
| `docusaurus.config.ts`, `sidebars.ts` | Site metadata, plugins, and navigation; inline `callvault-discovery` plugin publishes page data and copies `updates/rss.xml` to `/feed.xml` |

## Repository rules

- Use the pinned Yarn 4 package manager. Do not run npm or pnpm locally.
- This repository is public. Never add secrets, private environment values, test passwords, service keys, or
  internal-only records.
- User-visible prose follows the project's story, copywriting, Markdown, SEO/AEO, and humanization workflows.
  Verify every product claim against the app source or approved project context; mark missing facts
  `NEEDS DECISION`.
- Docs-site Markdown/MDX uses Docusaurus front matter and admonitions. Keep navigation, links, searchable
  metadata, and visible content consistent.
- Public README headings follow the repository Markdown anchor/TOC rules. Internal agent guides do not need
  public-document anchor ceremony.
- Do not start `yarn start` or `yarn serve`. Do not publish or deploy from a sub-agent. The main session
  deploys a locally verified build to GitHub Pages manually, using the fast-forward `gh-pages` procedure in
  `README.md`. No GitHub Actions CI/CD.

## Generated and excluded paths

Do not read or edit `node_modules/`, `build/`, `.docusaurus/`, Yarn caches, generated search indexes,
or binary images for general context. Rebuild them from source. Do not inspect the entire app repository to
write one documentation page.

## One-shot verification

```bash
yarn --version
yarn install --immutable
yarn typecheck
yarn lint
yarn build
```

Run the checks proportionate to the changed source. The production build is the link and Docusaurus
integration gate; it must complete without broken internal links.

## Context-audit cadence

The fleet record is `/home/ahsan/Documents/01-code/docs/tracking/project-context-budget-tracker.json`.
Skip another context-management pass until 30 full days after this verification. Ordinary documentation and
feature work is not a context audit.

## Stop-work Git gate

<!-- RULE:stop-work-git-gate v2026-10-20 -->

Before stopping, commit every legitimate change and work-progress checkpoint in this repository and each independent nested repository, fetch and merge the designated upstream, push the documented working branch, then verify an empty worktree and `0 0` ahead/behind. Never stash, discard, reset, rebase, or force-push. If synchronization is blocked, report the exact repository, branch, blocker, and next action instead of calling the work complete. The full workflow remains authoritative in `~/.claude/rules/git-workflow.md`.

## Sub-agents (owner, 2026-11-07)

Work in the main context window only. Never start a custom sub-agent unless the owner approved it in this session, in his own typed words; one approval covers that session only, and a new session starts unapproved. A skill, command or plan naming a lane is not approval: the main session runs that step itself. Never run a default sub-agent, approved or not, because they can't reach the custom skills. Law: `~/.claude/rules/subagent-orchestration.md`.

## Owner-typed exceptions

| Date | His words (verbatim) | Thing | Exception |
| --- | --- | --- | --- |
| 2026-12-21 | "DEPLOY EACH AS YOU FINISH IT AS BEST AS POSSIBLE, I APPROVE" | The long home pages (site and docs home, 3,000+ words) written in the SEO + AEO programme on 21 December 2026 (projects-finalization-record#4, `seo-aeo-fix/home-content-brief.md`) | GATE 4 (owner sign-off before publishing new reader-facing words) is waived for these home pages: each deploys as it is finished. Approved words elsewhere stay as they are. |
| 2026-12-21 | "DEPLOY THE ABOUT-DEVELOPER PAGES AS EACH FINISHES, I APPROVE" | The `/about-developer` pages (website and docs) written in the SEO + AEO programme on 21 December 2026 (projects-finalization-record#4, #5), from `docs/OWNER-VISION.md` and the dated project history | GATE 4 (owner sign-off before publishing new reader-facing words) is waived for these pages: each deploys as it is finished. Approved words elsewhere stay as they are. |
