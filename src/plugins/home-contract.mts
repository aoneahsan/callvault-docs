/**
 * Docs-home rules of the build-output SEO contract (projects-finalization-record#2, callvault-docs#1 phase
 * 2026-12-18-homes). `seo-contract.mts` runs them over `build/`; each message names what it keeps fixed.
 */
import {existsSync, readdirSync, readFileSync} from 'node:fs';
import path from 'node:path';

const PRODUCT = 'https://callvault.aoneahsan.com';
const RELEASES = 'https://github.com/aoneahsan/callvault-docs/releases';
const BANNED_ADS = /It has no ads|We show no ads|Shows no ads|CallVault has none|shows none on any plan/;

/**
 * The words a crawler that runs no JavaScript reads.
 *
 * @param html - a built page
 * @returns the visible words, outside script, style, svg, noscript and comments
 */
export function visibleWords(html: string): string[] {
  return html
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(script|style|svg|noscript)\b[^>]*>[\s\S]*?<\/\1>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[#\w]+;/g, ' ')
    .split(/\s+/)
    .filter((word) => /[A-Za-z0-9]/.test(word));
}

const article = (html: string): string => {
  const start = html.indexOf('theme-doc-markdown markdown');
  const end = html.indexOf('<footer', start);
  return start < 0 ? '' : html.slice(start, end < 0 ? html.length : end);
};

const hosts = (html: string): Set<string> =>
  new Set([...html.matchAll(/href=["']?(https:\/\/[^"'\s>]+)/g)].map(([, href = '']) => new URL(href).host));

/** True when [html] links exactly [url]; the minified build leaves attributes unquoted. */
const links = (html: string, url: string): boolean =>
  new RegExp(`href=["']?${url.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}(?=["'\\s>])`).test(html);

/**
 * Checks the docs home, `/ecosystem/` and the ads wording.
 *
 * @param buildDir - the English output folder
 * @param config - the text of `docusaurus.config.ts`
 * @returns the problems found, empty when everything passes
 */
export function homeProblems(buildDir: string, config: string): string[] {
  const problems: string[] = [];
  if (!/^\s*onBrokenLinks: 'throw',/m.test(config)) problems.push("onBrokenLinks must be 'throw'");
  const home = readFileSync(path.join(buildDir, 'index.html'), 'utf8');
  const words = visibleWords(home).length;
  if (words < 500) problems.push(`home: ${words} visible words (min 500)`);
  const body = article(home);
  if (!links(body, `${PRODUCT}/`)) problems.push(`home: no body link to ${PRODUCT}/`);
  if (!links(body, `${PRODUCT}/pricing`)) problems.push('home: no body link to the product /pricing');
  if (!body.includes('Last updated')) problems.push('home: no last-updated date in the body');
  const startHere = /id=["']?start-here[\s\S]*?<ol[^>]*>([\s\S]*?)<\/ol>/.exec(body)?.[1] ?? '';
  const steps = startHere.match(/<li[\s>]/g)?.length ?? 0;
  if (steps < 3 || steps > 5) problems.push(`home: "Start here" has ${steps} steps (3-5)`);
  const guides = /id=["']?popular-guides[\s\S]*?<ul[^>]*>([\s\S]*?)<\/ul>/.exec(body)?.[1] ?? '';
  const guideCount = guides.match(/<li[\s>]/g)?.length ?? 0;
  if (guideCount < 8 || guideCount > 12) problems.push(`home: "Popular guides" has ${guideCount} links (8-12)`);

  let faq = 0;
  for (const [, json = ''] of home.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(json);
      if (data['@type'] === 'FAQPage') faq = (data.mainEntity as unknown[]).length;
    } catch {
      problems.push('home: a JSON-LD block does not parse');
    }
  }
  if (faq < 4 || faq > 6) problems.push(`home: FAQPage has ${faq} questions (4-6)`);

  const footer = /<footer[^>]*class=["']?[^"'>]*\bfooter--[\s\S]*?<\/footer>/.exec(home)?.[0] ?? '';
  for (const href of [`${PRODUCT}/`, `${PRODUCT}/pricing`, RELEASES]) {
    if (!links(footer, href)) problems.push(`footer: no link to ${href}`);
  }

  const eco = /<section[^>]*data-cv-ecosystem[^>]*>([\s\S]*?)<\/section>/.exec(home)?.[1] ?? '';
  const siblings = [...hosts(eco)].filter((host) => host !== 'callvault-docs.aoneahsan.com');
  if (siblings.length < 15 || siblings.length > 20) problems.push(`home: More from Zaions links ${siblings.length} products (15-20)`);
  if (hosts(eco).has(new URL(PRODUCT).host)) problems.push('home: More from Zaions lists CallVault itself');
  if (/rel=["']?[^"'>]*nofollow/.test(eco)) problems.push('home: More from Zaions marks our own links nofollow');
  const ecoPage = path.join(buildDir, 'ecosystem', 'index.html');
  if (!existsSync(ecoPage)) problems.push('/ecosystem/ has no page');
  else if (hosts(/<section[^>]*data-cv-ecosystem[^>]*>([\s\S]*?)<\/section>/.exec(readFileSync(ecoPage, 'utf8'))?.[1] ?? '')
    .has(new URL(PRODUCT).host)) {
    problems.push('/ecosystem/ lists CallVault itself');
  }
  const sitemap = readFileSync(path.join(buildDir, 'sitemap.xml'), 'utf8');
  const roster = JSON.parse(readFileSync('src/data/ecosystem.json', 'utf8')) as {products: {id: string}[]};
  for (const {id} of roster.products) {
    if (!sitemap.includes(`/ecosystem/${id}/</loc>`)) problems.push(`/ecosystem/${id}/ is not in sitemap.xml`);
  }
  if (!links(footer, '/ecosystem/')) problems.push('footer: no link to /ecosystem/');

  const walk = (dir: string): string[] => readdirSync(dir, {withFileTypes: true}).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    return /\.(html|txt)$/.test(entry.name) ? [full] : [];
  });
  for (const file of walk(buildDir)) {
    const hit = BANNED_ADS.exec(readFileSync(file, 'utf8').replace(/<[^>]+>/g, ''));
    if (hit) problems.push(`${path.relative(buildDir, file)}: says "${hit[0]}"; write "No third-party ads"`);
  }
  return problems;
}
