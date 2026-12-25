import fs from 'node:fs/promises';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import type { Config, LoadContext, Plugin } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import { themes as prismThemes } from 'prism-react-renderer';
import { APPS_LASTMOD, OTHER_PLATFORMS, platformHref } from './src/data/platforms';
import ecosystemRoster from './src/data/ecosystem.json';
import ecosystemPages from './src/plugins/ecosystem-pages';
import { ABOUT_UPDATED } from './src/data/about-developer';
import {searchLanguage} from './src/plugins/search-language';
import { seoRedirects } from './src/plugins/seo-redirects.mts';
import noGlobalHighlighter from './src/plugins/no-global-highlighter';
import reactApart from './src/plugins/react-apart';
import {lightCode} from './src/plugins/light-code';

const structuredData = require('./src/plugins/structured-data.js');

const SITE_URL = 'https://callvault-docs.aoneahsan.com';
const APP_URL = platformHref('web');
const REPO_URL = 'https://github.com/aoneahsan/callvault-docs';

/** The ten languages, in the order every CallVault surface lists them, each in its own script. */
const LANGUAGES: Record<string, string> = {
  en: 'English', 'zh-Hans': '简体中文', hi: 'हिन्दी', es: 'Español', ar: 'العربية',
  fr: 'Français', 'pt-BR': 'Português (Brasil)', ru: 'Русский', ja: '日本語', ur: 'اردو',
};
const LIVE_LOCALES = Object.keys(LANGUAGES).filter((locale) => locale === 'en' || existsSync(path.join(__dirname, 'i18n', locale)));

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

/** Shape published to `/sitemap` and `/feed` through `usePluginData('callvault-discovery')`. */
type DiscoveryEntry = { title: string; description: string; permalink: string; tags: string[] };
type DiscoveryGroup = { label: string; permalink?: string; entries: DiscoveryEntry[] };
type DiscoveryUpdate = DiscoveryEntry & { date: string };

/** The fields read from the docs and blog plugins' loaded content. */
type LoadedDoc = Omit<DiscoveryEntry, 'tags'> & { id: string; unlisted?: boolean; frontMatter: { topics?: unknown } };

/** A doc's topic labels from its `topics:` front matter (the tag pages were retired, callvault-docs#1). */
const topicsOf = (frontMatter: { topics?: unknown }): string[] =>
  Array.isArray(frontMatter.topics) ? frontMatter.topics.map(String) : [];
type SidebarItem = {
  type: string;
  id?: string;
  label?: string;
  items?: SidebarItem[];
  link?: { type: string; id?: string; permalink?: string };
};
type LoadedDocs = {
  loadedVersions: { docs: LoadedDoc[]; sidebars: Record<string, SidebarItem[]> }[];
};
type LoadedBlog = {
  blogPosts: {
    metadata: {
      title: string;
      description: string;
      permalink: string;
      date: Date | string;
      unlisted?: boolean;
      tags: { label: string }[];
    };
  }[];
};

/**
 * Resolves once the blog plugin has finished writing its RSS file.
 *
 * Why: Docusaurus core runs every plugin's `postBuild` concurrently (`Promise.all` in
 * `executePluginsPostBuild`, core 3.10.2), and the blog writes `rss.xml` in its own `postBuild`
 * with a non-atomic `outputFile`, last after its XSL files. There is no supported hook ordering and
 * no option to emit the feed at the site root. Re-check on every Docusaurus upgrade; remove this
 * wait (and copy directly) once core orders `postBuild` or the blog can write a root feed path.
 * Fails the build rather than shipping without `/feed.xml`.
 */
async function waitForBlogRss(file: string, timeoutMs = 60_000): Promise<void> {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    const body = await fs.readFile(file, 'utf8').catch(() => '');
    if (body.trimEnd().endsWith('</rss>')) return;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error(`callvault-discovery: ${file} was not written within ${timeoutMs} ms`);
}

/**
 * Feeds the human `/sitemap` and `/feed` pages from the docs and blog plugins' own data, so neither
 * page keeps a list that can drift, and publishes the updates RSS at the root `/feed.xml`.
 */
/**
 * Docusaurus ships this config and every route module path to the browser, so a require.resolve() plugin or any
 * other absolute path would publish this machine's folders in main.js. Fails the build when one appears.
 */
function assertNoLocalPaths(outDir: string, siteDir: string): void {
  const jsDir = path.join(outDir, 'assets', 'js');
  const forms = [siteDir.split(path.sep).join('/'), siteDir.split(path.sep).join('\\\\')];
  for (const file of readdirSync(jsDir).filter((name) => name.endsWith('.js'))) {
    const text = readFileSync(path.join(jsDir, file), 'utf8');
    const found = forms.find((form) => text.includes(form));
    if (found) throw new Error(`${file} carries the local path ${found}: name plugins by package, never require.resolve()`);
  }
}

function discoveryPlugin({ siteDir, i18n }: LoadContext): Plugin {
  return {
    name: 'callvault-discovery',
    async allContentLoaded({ allContent, actions }) {
      const docsContent = allContent['docusaurus-plugin-content-docs']?.default as LoadedDocs | undefined;
      const blogContent = allContent['docusaurus-plugin-content-blog']?.default as LoadedBlog | undefined;

      const version = docsContent?.loadedVersions[0];
      const docs = new Map((version?.docs ?? []).filter((d) => !d.unlisted).map((d) => [d.id, d]));
      const toEntry = (doc: LoadedDoc): DiscoveryEntry => ({
        title: doc.title,
        description: doc.description,
        permalink: doc.permalink,
        // Topics are front matter, not tag routes (the /tags/* pages were retired, SA-P32).
        tags: topicsOf(doc.frontMatter),
      });
      const placed = new Set<string>();
      const take = (items: SidebarItem[] = []): DiscoveryEntry[] =>
        items.flatMap((item) => {
          const doc = item.type === 'doc' && item.id ? docs.get(item.id) : undefined;
          if (!doc) return item.type === 'category' ? take(item.items) : [];
          placed.add(doc.id);
          return [toEntry(doc)];
        });

      const general: DiscoveryEntry[] = [];
      const groups: DiscoveryGroup[] = [];
      for (const item of Object.values(version?.sidebars ?? {}).flat()) {
        if (item.type === 'category') {
          groups.push({ label: item.label ?? '', permalink: item.link?.permalink, entries: take(item.items) });
        } else {
          general.push(...take([item]));
        }
      }
      const unplaced = [...docs.values()].filter((d) => !placed.has(d.id)).map(toEntry);
      const docGroups: DiscoveryGroup[] = [
        { label: 'Overview', entries: [...general, ...unplaced] },
        ...groups,
      ].filter((g) => g.entries.length > 0);

      const updates: DiscoveryUpdate[] = (blogContent?.blogPosts ?? [])
        .filter((post) => !post.metadata.unlisted)
        .map(({ metadata }) => ({
          title: metadata.title,
          description: metadata.description,
          permalink: metadata.permalink,
          tags: [],
          date: new Date(metadata.date).toISOString(),
        }))
        .sort((a, b) => b.date.localeCompare(a.date));

      actions.setGlobalData({ docGroups, updates });
    },
    async postBuild({ outDir }) {
      assertNoLocalPaths(outDir, siteDir);
      // Every language writes its own sitemap; the one robots.txt at the site root names them all.
      if (i18n.currentLocale === i18n.defaultLocale) {
        const others = LIVE_LOCALES.filter((locale) => locale !== i18n.defaultLocale);
        await fs.appendFile(path.join(outDir, 'robots.txt'), others.map((locale) => `Sitemap: ${SITE_URL}/${locale}/sitemap.xml\n`).join(''));
      }
      // Root `/feed.xml` is the updates RSS. Its XSL and CSS travel with it so the relative
      // `rss.xsl` / `rss.css` references still resolve from the site root.
      const source = path.join(outDir, 'updates');
      await waitForBlogRss(path.join(source, 'rss.xml'));
      for (const file of ['rss.xml', 'rss.xsl', 'rss.css']) {
        const target = file === 'rss.xml' ? 'feed.xml' : file;
        await fs.copyFile(path.join(source, file), path.join(outDir, target));
      }
    },
  };
}

// Page counting. The ID comes from a git-ignored `.env` (see `.env.example`); without one nothing is counted.
try {
  process.loadEnvFile('.env');
} catch {
  // no .env: the site builds without page counting
}
const gaMeasurementId = process.env.GA_MEASUREMENT_ID?.trim() ?? '';

const config: Config = {
  headTags: [
    // Publisher entity on every page (callvault-docs#1 AEO 7-8): the owner and Zaions, with the profiles aoneahsan.com lists.
    { tagName: 'script', attributes: { type: 'application/ld+json' }, innerHTML: JSON.stringify({"@context": "https://schema.org", "@graph": [{"@type": "Person", "@id": "https://aoneahsan.com/#person", "name": "Ahsan Mahmood", "alternateName": ["Ahsan", "aoneahsan", "a1ahsan", "A1 Ahsan", "AOne Ahsan"], "url": "https://aoneahsan.com", "jobTitle": "Founder and developer, Zaions", "worksFor": {"@id": "https://zaions.com/#organization"}, "sameAs": ["https://aoneahsan.com", "https://zaions.com", "https://github.com/aoneahsan", "https://www.linkedin.com/in/aoneahsan/", "https://www.npmjs.com/~aoneahsan", "https://www.upwork.com/freelancers/aoneahsan", "https://orcid.org/0009-0006-2311-8687"]}, {"@type": "Organization", "@id": "https://zaions.com/#organization", "name": "Zaions", "alternateName": ["Zaions products", "Zaions projects"], "url": "https://zaions.com", "logo": "https://zaions.com/assets/logos/zaions-mark.png", "founder": {"@id": "https://aoneahsan.com/#person"}, "sameAs": ["https://zaions.com", "https://github.com/aoneahsan"]}, {"@type": "WebSite", "@id": "https://callvault-docs.aoneahsan.com/#website", "name": "CallVault Docs", "url": "https://callvault-docs.aoneahsan.com/", "publisher": {"@id": "https://zaions.com/#organization"}, "author": {"@id": "https://aoneahsan.com/#person"}, "about": {"@type": "SoftwareApplication", "name": "CallVault", "url": "https://callvault.aoneahsan.com", "sameAs": ["https://github.com/aoneahsan/callvault"]}}]}) },
    { tagName: 'meta', attributes: { name: 'yandex-verification', content: 'bfb02722189028cf' } },
  ],
  title: 'CallVault Docs',
  tagline:
    'CallVault records your own Android calls and keeps them on the phone unless you turn on private cloud backup.',
  favicon: 'img/favicon.svg',

  url: SITE_URL,
  baseUrl: '/',
  // Every page is `<route>/index.html`: GitHub Pages then 301s `/x` to `/x/`. With `false` it served `x.html` and
  // 404ed every slashed link (callvault-docs#1, SA-P26).
  trailingSlash: true,

  organizationName: 'aoneahsan',
  projectName: 'callvault-docs',

  future: {
    v4: true,
    faster: true,
  },

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',

  markdown: {
    mermaid: true,
    format: 'detect',
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  // JSON-LD read back out of the rendered pages; plugin data for /sitemap and /feed, plus /feed.xml.
  clientModules: ['./src/clientModules/pageCount.ts', './src/clientModules/quietPrefetch.ts', './src/clientModules/wholePageForLinks.ts'],
  plugins: [
    reactApart,
    noGlobalHighlighter,
    structuredData,
    discoveryPlugin,
    ecosystemPages,
    // The retired tag and author pages lead to real pages; src/plugins/seo-contract.mts re-checks every one after the build.
    ['@docusaurus/plugin-client-redirects', { redirects: seoRedirects(__dirname) }],
  ],

  themes: [
    '@docusaurus/theme-mermaid',
    [
      // Public product-docs pattern: bundled local search (no external service). Named by package, never
      // require.resolve(): the config ships to the browser, and a resolved path would publish this machine's folders.
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        language: searchLanguage(process.env.DOCUSAURUS_CURRENT_LOCALE),
        indexBlog: true,
        indexPages: true,
        docsRouteBasePath: '/',
        highlightSearchTermsOnTargetPage: true,
        searchResultLimits: 10,
      },
    ],
  ],

  // A language goes live when its folder stands under `i18n/`; the build then fails on any word it still lacks.
  i18n: {
    defaultLocale: 'en',
    locales: LIVE_LOCALES,
    localeConfigs: Object.fromEntries(
      LIVE_LOCALES.map((locale) => [locale, {
        label: LANGUAGES[locale],
        htmlLang: locale,
        direction: locale === 'ar' || locale === 'ur' ? 'rtl' : 'ltr',
      }]),
    ),
  },

  stylesheets: [
    {
      href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap',
      type: 'text/css',
    },
  ],

  customFields: { pageCount: { id: gaMeasurementId } },

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
          // docs/PACKAGES.md is the fleet's fixed-path dependency record; this repo is
          // public, so it stays out of the site. `exclude` replaces the defaults, restated here.
          exclude: [
            '**/_*.{js,jsx,ts,tsx,md,mdx}',
            '**/_*/**',
            '**/*.test.{js,jsx,ts,tsx}',
            '**/__tests__/**',
            'PACKAGES.md',
            // docs/search-consoles/ is the fleet's fixed-path record of search-console work, never a page.
            'search-consoles/**',
          ],
          editUrl: `${REPO_URL}/tree/main/`,
          showLastUpdateTime: true,
          showLastUpdateAuthor: true,
        },
        blog: {
          routeBasePath: 'updates',
          blogTitle: 'CallVault updates',
          blogDescription: "Release notes and announcements for CallVault, newest first: what changed in the Android app, the web library and the docs, with the day each one shipped.",
          showReadingTime: true,
          blogSidebarTitle: 'Recent updates',
          feedOptions: {
            type: ['rss', 'atom'],
            title: 'CallVault updates',
            description: 'Release notes and announcements for CallVault.',
            copyright: `Copyright © ${new Date().getFullYear()} CallVault.`,
            xslt: true,
          },
          // One author, the CallVault team, written inline in each post; no tag or author pages (SA-P32).
          onInlineTags: 'warn',
          onInlineAuthors: 'ignore',
          onUntruncatedBlogPosts: 'ignore',
        },
        sitemap: {
          lastmod: 'date',
          changefreq: null,
          priority: null,
          // Slashed forms too: under `trailingSlash: true` routes end in `/`. Every language carries its own prefix.
          ignorePatterns: LIVE_LOCALES.flatMap((locale) => [
            '/search', '/search/', '/tags', '/tags/', '/tags/**',
            '/updates/archive', '/updates/archive/', '/updates/authors', '/updates/authors/',
            '/updates/tags', '/updates/tags/', '/updates/tags/**',
          ].map((route) => (locale === 'en' ? route : `/${locale}${route}`))),
          filename: 'sitemap.xml',
          createSitemapItems: async ({ defaultCreateSitemapItems, ...params }) => {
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
            return categoriesDated.map((item) => {
              const dated = routeOf(item.url) === '/sitemap'
                ? { ...item, lastmod: sitemapDay } : item;
              if (!/^\d{4}-\d{2}-\d{2}$/.test(String(dated.lastmod ?? ''))) {
                throw new Error(`Sitemap route has no truthful date: ${dated.url}`);
              }
              return dated;
            });
          },
        },
        theme: {
          customCss: ['./src/css/custom.css', './src/css/scripts.css'],
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/callvault-social.png',
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: true,
    },
    navbar: {
      // The logo spells the name, so there is no title beside it.
      logo: {
        alt: 'CallVault docs',
        src: 'img/logo.svg',
        srcDark: 'img/logo-dark.svg',
        width: 128,
        height: 32,
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docsSidebar',
          position: 'left',
          label: 'Docs',
        },
        { to: '/changelog', label: 'Changelog', position: 'left' },
        { to: '/updates', label: 'Updates', position: 'left' },
        {
          type: 'dropdown',
          label: 'Get CallVault',
          position: 'right',
          items: [
            ...OTHER_PLATFORMS.map((platform) => ({ label: platform.name, href: platform.href })),
            { label: 'All apps', to: '/apps' },
          ],
        },
        {
          href: REPO_URL,
          label: 'GitHub',
          position: 'right',
        },
        ...(LIVE_LOCALES.length > 1 ? [{ type: 'localeDropdown', position: 'right' as const }] : []),
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Get CallVault',
          items: [
            ...OTHER_PLATFORMS.map((platform) => ({ label: platform.name, href: platform.href })),
            { label: 'All apps', to: '/apps' },
          ],
        },
        {
          title: 'Docs',
          items: [
            { label: 'Getting started', to: '/' },
            { label: 'User guide', to: '/user-guide/recording' },
            { label: 'Architecture', to: '/architecture/pipeline' },
            { label: 'Developers', to: '/developers' },
            { label: 'FAQ', to: '/reference/faq' },
          ],
        },
        {
          title: 'CallVault',
          items: [
            { label: 'CallVault website', href: `${APP_URL}/` },
            { label: 'Pricing', href: `${APP_URL}/pricing` },
            { label: 'Download the APK', href: platformHref('apk') },
            { label: 'Privacy policy', href: `${APP_URL}/privacy-policy` },
            { label: 'Terms', href: `${APP_URL}/terms` },
            { label: 'Data deletion', href: `${APP_URL}/data-deletion` },
          ],
        },
        {
          title: 'More',
          items: [
            { label: 'GitHub', href: REPO_URL },
            { label: 'Updates', to: '/updates' },
            { label: 'Feed', to: '/feed' },
            { label: 'Sitemap', to: '/sitemap' },
            { label: 'More from Zaions', to: '/ecosystem/' },
            { label: 'About the developer', to: '/about-developer/' },
            { label: 'The CallVault project page', href: 'https://aoneahsan.com/projects/com.aoneahsan.callvault' },
          ],
        },
      ],
      copyright: `CallVault — developed with love by the Zaions team · © ${new Date().getFullYear()} CallVault`,
    },
    mermaid: {
      theme: { light: 'base', dark: 'base' },
      options: {
        themeVariables: {
          primaryColor: '#d6f3f7',
          primaryBorderColor: '#166c7d',
          primaryTextColor: '#0d3e4a',
          lineColor: '#166c7d',
          secondaryColor: '#eef7f9',
          tertiaryColor: '#f6fbfc',
        },
      },
    },
    prism: {
      theme: lightCode,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'json', 'dart', 'kotlin', 'sql'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
