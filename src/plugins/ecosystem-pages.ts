import {existsSync, readFileSync} from 'node:fs';
import path from 'node:path';
import type {LoadContext, Plugin} from '@docusaurus/types';
import roster from '../data/ecosystem.json';

/** One product's page in one language, from `src/content/ecosystem/<locale>.json`. */
export interface ProductCopy {
  title: string;
  description: string;
  intro: string;
  sections: [question: string, answer: string][];
}

/**
 * Adds `/ecosystem/<product>/` for every product in the vendored roster. Fails the build when a product has no words
 * in the language being built, so a page can never fall back to another language unnoticed.
 *
 * @param context - the site and the language being built
 * @returns the plugin
 */
export default function ecosystemPages({siteDir, baseUrl, i18n, codeTranslations}: LoadContext): Plugin<Record<string, ProductCopy>> {
  const file = path.join(siteDir, 'src/content/ecosystem', `${i18n.currentLocale}.json`);
  return {
    name: 'callvault-ecosystem-pages',
    getPathsToWatch: () => [file],
    loadContent() {
      if (!existsSync(file)) throw new Error(`No product pages in ${i18n.currentLocale}: src/content/ecosystem/${i18n.currentLocale}.json`);
      const own = i18n.currentLocale === i18n.defaultLocale ? [] : roster.products.filter((product) => product.id !== 'callvault');
      const missing = own.flatMap(({id, runsOn}) => [`ecosystem.line.${id}`, `ecosystem.runsOn.${runsOn}`]).filter((key) => !codeTranslations[key]);
      if (missing.length > 0) throw new Error(`${i18n.currentLocale}/code.json lacks ${missing.join(', ')}`);
      return JSON.parse(readFileSync(file, 'utf8')) as Record<string, ProductCopy>;
    },
    contentLoaded({content, actions}) {
      for (const {id} of roster.products.filter((product) => product.id !== 'callvault')) {
        const copy = content[id];
        if (!copy) throw new Error(`${i18n.currentLocale}.json has no words for ${id}`);
        actions.addRoute({path: `${baseUrl}ecosystem/${id}`, component: '@site/src/components/EcosystemProduct', exact: true, props: {id, copy}});
      }
    },
  };
}
