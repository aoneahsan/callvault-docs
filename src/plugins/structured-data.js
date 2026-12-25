const {execFileSync} = require('child_process');
const fs = require('fs');
const path = require('path');

/**
 * Generates JSON-LD from the pages Docusaurus actually rendered, after the build.
 *
 * Nothing here restates content by hand: each block is read back out of the built HTML,
 * so a page edit changes its schema on the next build and the two can never drift.
 *
 *  - `reference/faq.html`         -> FAQPage, one Question per rendered H2.
 *  - `getting-started/install.html` -> HowTo, one step per leading H2 whose section renders
 *    a numbered list or a command block, stopping at the first H2 that renders neither.
 */

const SITE = 'https://callvault-docs.aoneahsan.com';

/** The person who writes these docs, the same node every CallVault page names. */
const AUTHOR = {
  '@type': 'Person',
  '@id': 'https://aoneahsan.com/#person',
  name: 'Ahsan Mahmood',
  url: 'https://aoneahsan.com',
  sameAs: ['https://github.com/aoneahsan', 'https://www.linkedin.com/in/aoneahsan'],
};

/** The day a source file was first committed, or '' when git can't say. */
function firstCommitted(file) {
  try {
    const days = execFileSync('git', ['log', '--follow', '--format=%cs', '--', file], {encoding: 'utf8'}).trim().split('\n');
    return days[days.length - 1] || '';
  } catch {
    return '';
  }
}

const NAMED = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  hellip: '…',
  mdash: '—',
  ndash: '–',
  rsquo: '’',
  lsquo: '‘',
  ldquo: '“',
  rdquo: '”',
  middot: '·',
  rarr: '→',
};

function decodeEntities(input) {
  return input.replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z]+);/g, (match, body) => {
    if (body[0] === '#') {
      const code =
        body[1] === 'x' || body[1] === 'X'
          ? parseInt(body.slice(2), 16)
          : parseInt(body.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : match;
    }
    return Object.prototype.hasOwnProperty.call(NAMED, body) ? NAMED[body] : match;
  });
}

function textOf(html) {
  return decodeEntities(
    html
      .replace(/<a\b[^>]*class=(["']?)[^"'>]*hash-link[^"'>]*\1[^>]*>[\s\S]*?<\/a>/g, '')
      .replace(/<(script|style)\b[\s\S]*?<\/\1>/g, '')
      .replace(/<[^>]+>/g, ' '),
  )
    .replace(/​/g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s+([.,;:!?])/g, '$1')
    .trim();
}

/** The rendered article body, without the navigation and footer chrome around it. */
function articleOf(html) {
  const start = html.indexOf('theme-doc-markdown markdown');
  if (start === -1) return null;
  const from = html.indexOf('>', start) + 1;
  const end = html.indexOf('<footer', from);
  return html.slice(from, end === -1 ? html.length : end);
}

/** [{heading, html}] for every rendered H2, in document order. */
function h2Sections(article) {
  const heading = /<h2\b([^>]*)>([\s\S]*?)<\/h2>/g;
  const sections = [];
  let match;
  const marks = [];
  while ((match = heading.exec(article)) !== null) {
    marks.push({
      id: (/\bid=["']?([^"'\s>]+)/.exec(match[1]) || [])[1] || '',
      title: textOf(match[2]),
      start: heading.lastIndex,
    });
  }
  marks.forEach((mark, i) => {
    const stop = i + 1 < marks.length ? article.lastIndexOf('<h2', marks[i + 1].start) : article.length;
    sections.push({id: mark.id, heading: mark.title, html: article.slice(mark.start, stop)});
  });
  return sections;
}

function faqPage(html, site, route) {
  const article = articleOf(html);
  if (!article) return null;
  const questions = h2Sections(article)
    .map((section) => ({name: section.heading, text: textOf(section.html)}))
    .filter((q) => q.name && q.text);
  if (!questions.length) return null;
  const title = textOf((html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || '');
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    name: title,
    url: `${site}/${route}/`,
    mainEntity: questions.map((q) => ({
      '@type': 'Question',
      name: q.name,
      acceptedAnswer: {'@type': 'Answer', text: q.text},
    })),
  };
}

/**
 * FAQPage for a page whose questions are the H3s under one H2 (the docs home's "Questions about these docs"),
 * built from the rendered text so the markup can only say what the page shows.
 */
function faqUnderH2(html, site, sectionId) {
  const article = articleOf(html);
  if (!article) return null;
  const section = h2Sections(article).find((s) => s.id === sectionId);
  if (!section) return null;
  const heading = /<h3\b[^>]*>([\s\S]*?)<\/h3>/g;
  const marks = [];
  let match;
  while ((match = heading.exec(section.html)) !== null) {
    marks.push({name: textOf(match[1]), start: heading.lastIndex, at: match.index});
  }
  const questions = marks
    .map((mark, i) => ({
      name: mark.name,
      text: textOf(section.html.slice(mark.start, i + 1 < marks.length ? marks[i + 1].at : section.html.length)),
    }))
    .filter((q) => q.name && q.text);
  if (!questions.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    url: `${site}/`,
    mainEntity: questions.map((q) => ({
      '@type': 'Question',
      name: q.name,
      acceptedAnswer: {'@type': 'Answer', text: q.text},
    })),
  };
}

function howTo(html, site) {
  const article = articleOf(html);
  if (!article) return null;
  const steps = [];
  for (const section of h2Sections(article)) {
    const procedural = /<ol\b/.test(section.html) || /<pre\b/.test(section.html);
    if (!procedural) break;
    const text = textOf(section.html);
    if (!text) break;
    steps.push({'@type': 'HowToStep', name: section.heading, text});
  }
  if (steps.length < 2) return null;
  const title = textOf((html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || '');
  const description = decodeEntities(
    (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '',
  );
  // Dates are the page's own: the last-updated time Docusaurus printed and the day the source first went in.
  const modified = ((html.match(/<time datetime=["']?([\d-]{10})/) || [])[1]) || '';
  const published = firstCommitted('docs/getting-started/install.md') || modified;
  const data = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: title,
    url: `${site}/getting-started/install/`,
    author: AUTHOR,
    step: steps,
  };
  if (description) data.description = description;
  if (published) data.datePublished = published;
  if (modified) data.dateModified = modified;
  return data;
}

// `trailingSlash: true`: every page is `<route>/index.html` (callvault-docs#1, SA-P26).
const PAGES = [
  ['reference/faq/index.html', (html, site) => faqPage(html, site, 'reference/faq')],
  ['white-label/faq/index.html', (html, site) => faqPage(html, site, 'white-label/faq')],
  ['getting-started/install/index.html', howTo],
  ['index.html', (html, site) => faqUnderH2(html, site, 'questions-about-these-docs')],
];

// Only utility pages: the search screen and the 404. Public pages are never noindex (owner, 2026-11-27); the tag and
// author pages that used to be listed here were retired and redirect to real pages instead.
const NOINDEX_PAGES = ['search', '404.html'];

function htmlFilesUnder(target) {
  if (!fs.existsSync(target)) return [];
  if (fs.statSync(target).isFile()) return [target];
  return fs.readdirSync(target, {withFileTypes: true}).flatMap((entry) => {
    const full = path.join(target, entry.name);
    if (entry.isDirectory()) return htmlFilesUnder(full);
    return entry.name.endsWith('.html') ? [full] : [];
  });
}

module.exports = function structuredDataPlugin({baseUrl, i18n}) {
  // `/` in English, `/<locale>/` in the others.
  const site = `${SITE}${baseUrl}`.replace(/\/$/, '');
  return {
    name: 'callvault-structured-data',
    async postBuild({outDir}) {
      // Utility pages left out of the sitemap must also say noindex, in the name=robots
      // form crawlers read. The search plugin's own tag uses property=robots.
      for (const relative of NOINDEX_PAGES) {
        for (const full of htmlFilesUnder(path.join(outDir, relative))) {
          const html = fs.readFileSync(full, 'utf8');
          if (/<meta[^>]+name=["']?robots["']?[^>]*noindex/.test(html)) continue;
          const tag = '<meta name="robots" content="noindex, follow">';
          fs.writeFileSync(full, html.replace('</head>', `${tag}</head>`), 'utf8');
        }
      }
      for (const [file, build] of PAGES) {
        const full = path.join(outDir, file);
        if (!fs.existsSync(full)) continue;
        const html = fs.readFileSync(full, 'utf8');
        const data = build(html, site);
        if (!data) continue;
        data.inLanguage = i18n.currentLocale;
        const json = JSON.stringify(data).replace(/</g, '\\u003C');
        const tag = `<script type="application/ld+json">${json}</script>`;
        fs.writeFileSync(full, html.replace('</head>', `${tag}</head>`), 'utf8');
      }
    },
  };
};
