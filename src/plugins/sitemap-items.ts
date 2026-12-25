import { execFileSync } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import type { Options } from '@docusaurus/preset-classic';
import { ABOUT_UPDATED } from '../data/about-developer';
import ecosystemRoster from '../data/ecosystem.json';
import { APPS_LASTMOD } from '../data/platforms';

type CreateSitemapItems = NonNullable<Exclude<Options['sitemap'], false | undefined>['createSitemapItems']>;

/** A source's last committed edit, not the build day or a post's publication day. */
function sourceDay(file: string): string {
  const day = execFileSync('git', ['log', '-1', '--format=%cs', '--', file], {
    cwd: process.cwd(), encoding: 'utf8',
  }).trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) {
    throw new Error(`Sitemap source has no committed change date: ${file}`);
  }
  return day;
}

/** Blog slugs come from the same front matter that creates their routes. */
async function blogSourceDays(): Promise<Map<string, string>> {
  const days = new Map<string, string>();
  for (const file of await fs.readdir('blog')) {
    if (!/\.mdx?$/.test(file)) continue;
    const source = await fs.readFile(path.join('blog', file), 'utf8');
    const frontMatter = /^---\r?\n([\s\S]*?)\r?\n---/.exec(source)?.[1];
    if (!frontMatter) throw new Error(`Blog post has no front matter: ${file}`);
    if (/^(?:draft|unlisted):\s*true\s*$/m.test(frontMatter)) continue;
    const slug = /^slug:\s*['"]?([^'"\r\n]+)['"]?\s*$/m.exec(frontMatter)?.[1]
      ?? file.replace(/^\d{4}-\d{2}-\d{2}-/, '').replace(/\.mdx?$/, '');
    const route = `/updates/${slug.trim().replace(/^\/+|\/+$/g, '')}`;
    if (days.has(route)) throw new Error(`Duplicate blog sitemap route: ${route}`);
    days.set(route, sourceDay(path.join('blog', file)));
  }
  return days;
}

const newestDay = (days: Iterable<string>): string => [...days].sort().at(-1) ?? '';

/** Every sitemap URL with the day its page really changed; the build fails on a page without one. */
export const sitemapItems = (locales: string[]): CreateSitemapItems => async ({ defaultCreateSitemapItems, ...params }) => {
  const items = await defaultCreateSitemapItems(params);
  const blogDays = await blogSourceDays();
  const newestPostDay = newestDay(blogDays.values());
  // Slashless, whatever `trailingSlash` puts on the URL, so every date lookup compares one form.
  // The language prefix goes too: a translated page keeps its English page's dates.
  const { baseUrl } = params.siteConfig;
  const routeOf = (url: string): string =>
    `/${new URL(url).pathname.slice(baseUrl.length)}`.replace(/(.)\/+$/, '$1');
  const withDates = items.map((item) => {
    const route = routeOf(item.url);
    const blogDay = blogDays.get(route);
    if (blogDay) return { ...item, lastmod: blogDay };
    // `/apps` lists the released surfaces; it changes when their proof date does.
    if (route === '/apps') return { ...item, lastmod: APPS_LASTMOD };
    // `/ecosystem` lists the vendored roster; it changes when the roster is vendored again.
    if (/^\/ecosystem(\/|$)/.test(route)) return { ...item, lastmod: ecosystemRoster.vendoredOn };
    // `/about-developer` carries its own visible date; the sitemap uses the same one.
    if (route === '/about-developer') return { ...item, lastmod: ABOUT_UPDATED };
    if (route === '/updates') {
      if (!newestPostDay) throw new Error('Blog index has no dated posts');
      return { ...item, lastmod: newestPostDay };
    }
    if (route === '/feed') {
      return { ...item, lastmod: newestDay([sourceDay('src/pages/feed.tsx'), newestPostDay]) };
    }
    return item;
  });

  // Generated category indexes change as their listed docs change.
  const categoriesDated = withDates.map((item) => {
    if (item.lastmod || routeOf(item.url) === '/sitemap') return item;
    const route = routeOf(item.url);
    const children = withDates.filter((child) =>
      routeOf(child.url).startsWith(`${route}/`) && child.lastmod);
    if (!children.length) throw new Error(`Sitemap route has no truthful date: ${route}`);
    return { ...item, lastmod: newestDay(children.map((child) => String(child.lastmod))) };
  });
  const sitemapDay = newestDay([
    sourceDay('src/pages/sitemap.tsx'),
    ...categoriesDated.filter((item) => routeOf(item.url) !== '/sitemap')
      .map((item) => String(item.lastmod)),
  ]);
  const dated = categoriesDated.map((item) => {
    const day = routeOf(item.url) === '/sitemap'
      ? { ...item, lastmod: sitemapDay } : item;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(day.lastmod ?? ''))) {
      throw new Error(`Sitemap route has no truthful date: ${day.url}`);
    }
    return day;
  });
  // The root sitemap lists every language: each page exists in all of them, with its English page's date.
  if (baseUrl !== '/') return dated;
  return locales.flatMap((locale) => dated.map((item) => {
    const url = new URL(item.url);
    return locale === 'en' ? item : { ...item, url: `${url.origin}/${locale}${url.pathname}` };
  }));
};
