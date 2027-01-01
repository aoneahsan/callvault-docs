# Search-console fix log — callvault-docs

Fixed path in every repo (`aoneahsan-cccs-search-issue-remediation`). Newest first. Not published: excluded in
`docusaurus.config.ts`. The audit session retests with the commands under **Retest**.

## Inter from this site · 2026-12-26

Status: live, gh-pages d1aa678 (main f873f0f).

SEO-34: every page waited for a Google Fonts stylesheet before it drew. Inter now comes from this site (`src/css/inter.css`: Latin,
extended Latin and Cyrillic), and the content policy no longer allows the two Google font hosts. Home page, three phone runs each: the
largest text at 1.8 to 2.9 s before, 1.1 to 1.4 s after. Both gates pass live with nothing open.

Retest: `curl -s https://callvault-docs.aoneahsan.com/ | grep -c googleapis.com/css` prints 0.

## Lighter first load · 2026-12-23

Status: live, gh-pages 4d937aa7 (main 172cd61); 16 files on the live site equal the build.

SEO-33 and SEO-34, the speed checks. The home page's start-up script goes from 559,293 to 460,446 bytes: React sits in its own file, the code highlighter loads with the first code block, and links on screen are fetched one at a time. Long pages lay out their lower blocks as they come near, and a section link lays out the whole page first so it lands on its heading. Text links are underlined and the light code colours reach 4.5:1.

## 2026-12-20 — comparison guides: every rival source read again

**Why.** The 12 guides under `/compare` said "checked 27 November 2026".

**Fix.** Each rival's own page was opened again on 2026-12-20. No price and no stated feature changed, so the guides change only their date: 20 December 2026 in the description and the first paragraph of each, and in the index.

**Live proof.** Pending deploy. Retest: open `/compare/` and expect "last checked 20 December 2026".

## 2026-12-19 — "More from Zaions" in the owner's order

The vendored roster follows the owner's order of 2026-12-19 (`projects-finalization-record` commit `18807c9`). The band before the footer shows every product with a `mainOrder`, lowest number first, without this host's own product. `/ecosystem` shows every product, main ones first, then the rest by id. aoneahsan.com (button "Visit aoneahsan.com") and SlackVault joined the list, each with a line written for this site.

The build's contract counts the band's followed product links, so a short or missing band stops the build. Retest: open the home page without scripts and compare the band with the roster's `mainOrder`.

## 2026-12-19 — aoneahsan/callvault-docs#1 (raise indexing odds, part 3): link to the aoneahsan.com project page

**Why.** The search audit's "raise indexing odds" box asks that product, docs and the aoneahsan.com project page link each other both ways with descriptive anchors. The project page (`https://aoneahsan.com/projects/com.aoneahsan.callvault`, 200) had no link back from the docs.

**Fix.** Footer column "More": "The CallVault project page" (`docusaurus.config.ts:443`), so every page carries it, do-follow.

**Contract.** `src/plugins/seo-contract.mts:22`, `:63-66` (chained after the build) requires the link on every page and refuses nofollow/ugc/sponsored. Removing it from `build/index.html` fails ("/ index.html: no link to the CallVault project page", exit 1); restored, "seo-contract: 1 locale(s) pass".

**Live proof.** live 2026-12-20 (gh-pages).

## callvault-docs#1 — docs home Google won't index (projects-finalization-record#2, phase-2026-12-18-homes) + boxes 1, 3, 6 · 2026-12-18 · commit `b83d7d6` · GitHub Pages `gh-pages` `37bef65`
Status: **live-verified, google-pending**

Live proof 2026-12-18 (main session): `/`, `/ecosystem/`, `/sitemap.xml`, `/llms.txt` are 200 and byte-identical to `build/`. IndexNow 200.

| Box | SA | What was wrong (evidence) | Root fix (file:line) | Contract test | Live proof (command → result) |
|---|---|---|---|---|---|
| (A) docs home: intro, Start here, Popular guides, FAQ + FAQPage, last updated, ≥ 500 words | SA-P34/P30 | live `/`: 510 visible words, no Start here, no guide list, no FAQ on the home | `docs/intro.md` rewritten (224-word intro written for the docs reader, 5 steps, 12 guides, 6 questions under "Questions about these docs", "Last updated: 18 December 2026"); `src/plugins/structured-data.js` `faqUnderH2` marks up only the visible H3 questions | `src/plugins/home-contract.mts` `homeProblems`: ≥ 500 visible words, Start here 3-5, guides 8-12, FAQPage 4-6, "Last updated", body links to the product home and `/pricing` | live 2026-12-20; local `build/index.html` 1,349 visible words, FAQPage 6 |
| (B) More from Zaions + /ecosystem/ in the footer | SA-P35 | 1 sibling host linked | `src/components/MoreFromZaions/index.tsx` (12 products from `src/data/ecosystem.json`, roster commit `42348988`, CallVault excluded twice, do-follow) above the footer on every page through `src/theme/Footer/index.tsx`; `src/pages/ecosystem.tsx` lists all 22 with an ItemList; sitemap lastmod = the roster's `vendoredOn` (`docusaurus.config.ts`) | 8-12 sibling hosts, never CallVault, no nofollow; `/ecosystem/` exists; footer links it | live 2026-12-20 |
| (B) footer: product home, /pricing, download | SA-P35 | footer had no pricing link | `docusaurus.config.ts` footer `CallVault` column: website, Pricing, Download the APK; `More`: More from Zaions | footer links all three | live 2026-12-20 |
| 1 | SA-P34 | home thin | as (A) | as (A) | live 2026-12-20 |
| 3 | SA-P32 | white-label pages not indexed | kept indexable and in the sitemap (owner law); they were already CallVault-specific; each now links its siblings with descriptive anchors (`docs/white-label/*.md`) | existing contract (no noindex) | live 2026-12-20 |
| 6 | SA-P35 | 22 pages with ≤ 1 body inbound link | link mesh: `/architecture/`, `/getting-started/`, `/reference/`, `/updates/`, `/user-guide/search-favorites/`, `/updates/callvault-white-label/`, `/compare/` and the white-label pages now have ≥ 2 body inbound links (home, `developers/index.md`, `install.md`, `recording.md`, `playback.md`, white-label pages) | — | live 2026-12-20 |
| found | owner decision 8 | "It has no ads" (home), "Shows no ads" / "CallVault has none" (compare guides) | "No third-party ads": `docs/intro.md`; compare guides regenerated from the app repo's `competitors.json` | `homeProblems` fails any other ads wording in `build/**/*.{html,txt}` | live 2026-12-20 |
| found | SA-P26 | `static/llms.txt` linked docs pages without the trailing slash; HowTo `url` slashless | `static/llms.txt`, `structured-data.js` howTo url | — | live 2026-12-20 |

Fail-before (the extended contract over the 2026-12-02 `build/`): `seo-contract: 25 problem(s)`, first lines `home: 496 visible words (min 500)`, `home: no body link to https://callvault.aoneahsan.com/`, `home: "Start here" has 0 steps (3-5)`, `home: FAQPage has 0 questions (4-6)`, `/ecosystem/ has no page`, `compare/bcr/index.html: says "Shows no ads"`. Pass-after: `yarn build` → `seo-contract: 1 locale(s) pass`.

### Pending
| Box | Why not done | Who | Next action |
|---|---|---|---|
| deploy + live proof | agents never deploy | main session | render at 1440/390, publish `build/` to `gh-pages`, re-measure `/` with the Googlebot UA, IndexNow for `/`, `/ecosystem/` and the changed pages |
| 6: the 11 `/compare/<slug>/` guides | each has 1 docs inbound link (the hub) plus the app site's compare page; a "similar recorders" block belongs in the generator `../callvault/tool/compare/build_pages.dart`, which is at the 500-line cap and needs a split first | agent | split the generator, add 3 related guides per page |
| 6: per-page unique enrichment | a content batch; planned, not executed without owner confirmation | owner → agent | confirm the batch plan in the report |
| Story GATE 4 for the new home words | owner gate | owner | review `docs/intro.md` and `src/data/ecosystem.json` lines |
| 2: compare refresh | data checked 2026-11-27, past 14 days | agent | `/comparison-hub` |
| Google indexing | Google's decision | daily audit | request indexing after deploy |

### Retest
```bash
curl -sA 'Mozilla/5.0 (compatible; Googlebot/2.1)' https://callvault-docs.aoneahsan.com/ | python3 -c "import re,sys;s=sys.stdin.read();s=re.sub(r'<!--[\s\S]*?-->',' ',s);s=re.sub(r'<(script|style|svg|noscript)\b[^>]*>[\s\S]*?</\1>',' ',s);print(len([w for w in re.sub(r'<[^>]+>',' ',s).split() if re.search('[A-Za-z0-9]',w)]))"   # >= 500
curl -s https://callvault-docs.aoneahsan.com/ | grep -o '"FAQPage"\|data-cv-ecosystem\|href=https://callvault.aoneahsan.com/pricing' | sort | uniq -c
curl -sI https://callvault-docs.aoneahsan.com/ecosystem/ | head -1   # 200
```

## callvault-docs#1 — URL-level indexing + AEO fix list · 2026-11-27 · commit: see `git log -- docs/search-consoles/fix-log.md`

Status: boxes 4, 5, 7, 8 and 9 plus the slash switch fixed; 1, 2 and 6 Pending; 3 answered by owner law. `yarn build`
(zero warnings) ends with `yarn seo:contract` (`src/plugins/seo-contract.mts`), which failed on a planted noindex on
the home page, then passed. Rendered `/white-label/faq/` at 1440. Live-verified, google-pending (commit `c927ed5`, gh-pages
`1d4fdc3`, IndexNow 200): `/white-label/faq` → 301 → 200 with FAQPage; Person, Organization and WebSite on every page;
`/updates/archive/` carries no noindex; old tag, author and `/docs/developers` URLs land; 0 unslashed sitemap URLs.

**2026-12-02 desktop check:** Google Search Console successfully read the Docs sitemap (62 discovered URLs) and feed
(6). URL Inspection still says the Docs homepage is **Crawled – currently not indexed** from its 2026-10-01 crawl,
before these fixes. The live test says the homepage is available to Google and can be indexed. Request indexing
returned “We had a problem submitting your indexing request. Please try again later”; no successful request or
indexing result is claimed. Bing URL Inspection says the Docs homepage is indexed, and Bing's sitemap is successful
with 62 discovered URLs. Yandex lists the property but its sitemap tool is in read-only mode.

| Box | SA | What was wrong (evidence) | Root fix (file) | Contract | Live proof |
|---|---|---|---|---|---|
| found · slashed URLs 404 | P26 | `trailingSlash: false` wrote `x.html` | `docusaurus.config.ts` `trailingSlash: true`; sitemap dates compare routes slashless (`routeOf`); ignore patterns gain slashed forms; `static/docs/developers.html` (a hand-made redirect that would 404 slashed) replaced by a redirect entry | fails on any `x.html` page, unslashed canonical or sitemap URL | see Retest |
| 4 · 16 tag pages | P32 | thin lists the sidebar already groups — and `src/plugins/structured-data.js` forced `noindex` onto them and the updates archive/author/tag pages, against the link law | tags → `topics:` in 48 docs (the `/sitemap` chips read it); `/tags/*`, `/updates/tags/*`, `/updates/authors/*` redirect to real pages (`src/plugins/seo-redirects.mts`, new dependency `@docusaurus/plugin-client-redirects`); the forced noindex now applies only to `/search/` and the 404 page. Updates posts carry the team inline as author (the author entry was a person; products speak as a team) | each redirect and target checked; no public noindex | see Retest |
| 7, 8 · no publisher entity, no sameAs | AI / SA-P20 | home JSON-LD was a BreadcrumbList only | `docusaurus.config.ts` `headTags`: a `@graph` on every page — Person `https://aoneahsan.com/#person` with the sameAs list aoneahsan.com publishes (GitHub, LinkedIn, npm, Upwork, ORCID) plus aoneahsan.com and zaions.com; Organization Zaions; WebSite with publisher, author and the CallVault SoftwareApplication (`sameAs` its GitHub repo) | JSON-LD must parse | see Retest |
| 9 · FAQ without FAQPage | P30 | `/white-label/faq` showed 7 questions with no FAQPage (`/reference/faq` had one) | `src/plugins/structured-data.js` builds FAQPage for both FAQ pages from the built HTML, each with its own URL | JSON-LD must parse | see Retest |
| 5 · feeds / llms.txt / sitemap | P33 | machine files; no `.md` mirrors | none needed | — | — |
| 3 · white-label pages | P32 | audit asked for noindex | overruled (owner, 2026-11-27: public pages are never noindexed); the pages are CallVault-specific (sideloaded APK, no iPhone build, call-recording specifics) | contract: no noindex | — |

### Pending

| Box | Why not done | Who | Next action |
|---|---|---|---|
| 2 · 11 compare pages | the competitor facts are past the 14-day refresh | `/comparison-hub` refresh | re-read each competitor's own pages |
| 1 · home not indexed | needs a stronger above-the-fold angle (Story Bible copy) | content pass | unique home copy, links in from the app and aoneahsan.com |
| 6 · 22 other pages | quality and authority signal | content pass | a unique angle per page; two inbound links each |
| Google re-crawl and Validate fix | the 2026-12-02 request failed in Google's console | connected desktop browser | Retry after the submission error clears; check for a new crawl and indexed state before validation |

### Retest

```bash
H=https://callvault-docs.aoneahsan.com
for p in /white-label/faq /tags/android/ /updates/authors/aoneahsan/ /docs/developers/; do printf '%s %s\n' "$p" "$(curl -s -o /dev/null -w '%{http_code} %{redirect_url}' "$H$p")"; done
curl -s "$H/white-label/faq/" | grep -oE '"@type":"(FAQPage|Person|Organization)"' | sort -u
curl -s "$H/updates/archive/" | grep -c 'noindex'   # 0
curl -s "$H/sitemap.xml" | grep -oE '<loc>[^<]*</loc>' | grep -vc '/</loc>'   # 0
```

### 2026-12-21 · seo-submit · docs

- IndexNow: 64 addresses, 200
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-22 · seo-submit · docs

- IndexNow: 64 addresses, 200
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-23 · seo-submit · docs

- IndexNow: 64 new or changed addresses in groups of 100, 200
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-24 · seo-submit · docs

- IndexNow: nothing new or changed since the last submission
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-26 · seo-submit · docs

- IndexNow: 875 new or changed addresses in groups of 100, 200
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-26 · seo-submit · docs

- IndexNow: 260 new or changed addresses in groups of 100, 200
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-26 · seo-submit · docs

- IndexNow: nothing new or changed since the last submission
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2027-01-01 · seo-submit · docs

- IndexNow: 290 new or changed addresses in groups of 100, 200
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)
