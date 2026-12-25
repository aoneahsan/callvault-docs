# Packages — CallVault docs

Last Updated: 2026-12-02

## 2026-12-02 update plan

Scope: this Docusaurus docs repository only. Update the Node LTS and Yarn pins, refresh every direct npm dependency to the latest stable release, and add a strict lint command because the site currently has no lint gate. Keep the site routes, published content, and GitHub Pages output contract intact. No data or schema changes are involved. Check install and peer resolution, TypeScript, lint, and the full build with its SEO contract; inspect warnings and deprecated APIs. A build failure or new lint diagnostic is fixed at its source. Success means immutable install, zero lint/build warnings, and triaged upstream peer warnings. Rollback is the previous lockfile and manifest if an upstream incompatibility cannot be repaired; document the exact blocker before any hold. The parent session owns render verification, deployment, and Git synchronization.

Node 26.14.0 LTS (`.nvmrc`, `engines.node >=26.14.0`), Yarn 4.19.0 (`packageManager`), classic `node-modules` linker,
`npmMinimalAgeGate: 0`. Checked with `npx -y npm-check-updates`; every direct dependency now matches latest stable. This file is excluded from the
published site (`docusaurus.config.ts` → docs `exclude`).

| Package | Range | Kind | Purpose |
|---|---|---|---|
| `@docusaurus/core`, `faster`, `plugin-content-docs`, `preset-classic`, `theme-common`, `theme-mermaid` | 3.10.2 | runtime | The site generator, Rspack build, docs/blog, theme and Mermaid diagrams |
| `@easyops-cn/docusaurus-search-local` | ^0.55.3 | runtime | Offline search, no third-party service. 0.55.3 sets its language rules once per process, so `src/plugins/search-language.ts` reloads it for each language. On an update, build without that reload, search in Russian and Arabic, and delete it once both find pages |
| `@mdx-js/react` | ^3.1.1 | runtime | MDX rendering |
| `clsx` | ^2.1.1 | runtime | Class names in the custom pages |
| `prism-react-renderer` | ^2.4.1 | runtime | Code highlighting themes |
| `react`, `react-dom` | ^19.3.1 | runtime | UI runtime |
| `@docusaurus/module-type-aliases`, `@docusaurus/types` | 3.10.2 | dev | Types for `@site/*`, `@theme/*` and the config |
| `@types/react`, `@types/react-dom` | ^19.3.3 / ^19.3.0 | dev | React types |
| `typescript` | ~7.0.2 | dev | Strict `yarn typecheck`; Docusaurus runs on TS 7 |
| `oxlint`, `oxlint-tsgolint` | ^1.96.0 / ^7.0.2009 | dev | Zero-warning, type-aware `yarn lint`, including deprecated TypeScript APIs |

## Notes

- Build script keeps `NODE_OPTIONS=--no-experimental-webstorage`: Docusaurus' SSG loads through the `eval` package,
  which copies every global and touches Node 26's disabled `localStorage`. Re-check on each Docusaurus minor; drop the
  flag when a build without it prints nothing.
- Yarn's immutable install succeeds but reports transitive peer warnings in Docusaurus 3.10.2 and Algolia autocomplete.
  The site declares its direct React and MDX peers; `yarn explain peer-requirements` shows the remaining warnings
  originate inside those upstream package graphs. Recheck when Docusaurus or Algolia releases a new stable version.
- `oxlint-tsgolint` is the stable type-aware backend. `tsrs` currently has only a beta dist-tag and is not installed.

## History

- 2026-12-02: Updated Node 26.13.1 → 26.14.0, Yarn 4.18.1 → 4.19.0 and `@types/react` 19.3.0 → 19.3.3.
  Added type-aware Oxlint, fixed the regex escape warnings it found, and enabled TypeScript `strict`. Immutable
  install, typecheck, lint, Docusaurus build and the SEO contract pass on Node 26.14.0.
- 2026-11-16: Node pin moved to 26.13.1 (`.nvmrc` added, `engines.node` was `>=18.0`). `ncu -u` found every
  dependency already at latest stable.
