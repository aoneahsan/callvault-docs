import {createRequire} from 'node:module';

/** The local search's rules for each language. English stays beside most, because names and code are English; Hindi's
    and Japanese's own rules read Latin letters too (and Hindi's word splitter fails beside another language). */
const RULES: Record<string, string[]> = {
  'zh-Hans': ['en', 'zh'], hi: ['hi'], es: ['en', 'es'], ar: ['en', 'ar'], fr: ['en', 'fr'],
  // Urdu has no rules in `lunr-languages`; it shares the Arabic script's.
  'pt-BR': ['en', 'pt'], ru: ['en', 'ru'], ja: ['ja'], ur: ['en', 'ar'],
};

/**
 * How the local search splits and matches words in the language being built. With English rules alone, Russian, Arabic
 * and Hindi searches find nothing.
 *
 * Why the cache is cleared: `@easyops-cn/docusaurus-search-local` 0.55.3 sets its rules up once per process
 * (`pluginInitialized` in `buildIndex.js`), so every language after the first was indexed with the first one's.
 * Docusaurus reads its config again for each language, one after another, so a fresh copy is loaded each time. Re-check
 * on every update of the plugin: when `buildIndex.js` no longer keeps that flag, delete the loop.
 *
 * @param locale - the language Docusaurus is building (`DOCUSAURUS_CURRENT_LOCALE`)
 * @returns the plugin's `language` option
 */
export function searchLanguage(locale = 'en'): string[] {
  const {cache} = createRequire(`${process.cwd()}/package.json`);
  for (const file of Object.keys(cache)) {
    if (/node_modules[\\/](@easyops-cn[\\/]docusaurus-search-local|lunr|lunr-languages)[\\/]/.test(file)) delete cache[file];
  }
  return RULES[locale] ?? ['en'];
}
