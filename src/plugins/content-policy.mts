/**
 * The content policy of every built page. GitHub Pages can't send response headers, so each page carries its own policy
 * in a meta tag: only this site's files, the page counter and the web font may load, and an inline script runs only if
 * its hash is listed. The hashes are read from the finished page, so this runs after every step that writes HTML.
 * A meta tag can't stop another site from framing the page; that needs a header.
 */
import { createHash } from 'node:crypto';
import { globSync, readFileSync, writeFileSync } from 'node:fs';

const GOOGLE = 'https://www.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com';
const INLINE = /<script(?![^>]*\ssrc=)(?![^>]*ld\+json)[^>]*>([\s\S]*?)<\/script>/g;

function policyFor(html: string): string {
  const hashes = new Set(
    [...html.matchAll(INLINE)].map((m) => `'sha256-${createHash('sha256').update(m[1]).digest('base64')}'`),
  );
  return [
    "default-src 'self'",
    ["script-src 'self'", ...hashes, 'https://www.googletagmanager.com'].join(' '),
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' data: https://fonts.gstatic.com",
    "img-src 'self' data: https:",
    `connect-src 'self' ${GOOGLE}`,
    "worker-src 'self' blob:",
    "frame-src 'none'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; ');
}

const pages = globSync('build/**/*.html');
for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  if (html.includes('http-equiv="Content-Security-Policy"')) throw new Error(`${page} already has a policy`);
  // The charset stays first; the policy has to come before the first script it speaks for.
  const at = /<meta charset=[^>]*>/i.exec(html) ?? /<head[^>]*>/i.exec(html);
  if (at === null) throw new Error(`${page} has no head to carry the policy`);
  const end = at.index + at[0].length;
  if (/<script/i.test(html.slice(0, end))) throw new Error(`${page} runs a script before its policy`);
  writeFileSync(page, `${html.slice(0, end)}<meta http-equiv="Content-Security-Policy" content="${policyFor(html)}">${html.slice(end)}`);
}
if (pages.length === 0) throw new Error('no built pages');
process.stdout.write(`content-policy: ${pages.length} pages\n`);
