import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';
import {runsOnOf, SIBLINGS, Visit} from '@site/src/components/MoreFromZaions/roster';
import styles from '@site/src/pages/ecosystem.module.css';
import type {ProductCopy} from '@site/src/plugins/ecosystem-pages';

const PERSON = {'@id': 'https://aoneahsan.com/#person'};

/**
 * `/ecosystem/<product>/`: how one sibling product is started and what it will not do, in the docs' own words.
 *
 * @param props.id - the product's roster id
 * @param props.copy - its words in the language being built
 * @returns the page
 */
export default function EcosystemProduct({id, copy}: {id: string; copy: ProductCopy}): ReactNode {
  const {siteConfig, i18n} = useDocusaurusContext();
  const all = useBaseUrl('/ecosystem/');
  const mark = useBaseUrl(`/img/ecosystem/${id}.svg`);
  const at = SIBLINGS.findIndex((sibling) => sibling.id === id);
  const product = SIBLINGS[at];
  const next = SIBLINGS[(at + 1) % SIBLINGS.length];
  if (!product || !next) throw new Error(`${id} is not in the roster`);
  const page = `${siteConfig.url}${all}${id}/`;
  // His portfolio is a person's site, never a piece of software.
  const about = product.kind === 'developer'
    ? PERSON
    : {'@type': 'SoftwareApplication', name: product.name, url: product.url, applicationCategory: product.category, operatingSystem: product.runsOn, author: PERSON};
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {'@type': 'WebPage', '@id': `${page}#page`, url: page, name: copy.title, description: copy.description, inLanguage: i18n.currentLocale, about},
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'CallVault documentation', item: `${siteConfig.url}${all.replace(/ecosystem\/$/, '')}`},
          {'@type': 'ListItem', position: 2, name: 'More from Zaions', item: `${siteConfig.url}${all}`},
          {'@type': 'ListItem', position: 3, name: product.name, item: page},
        ],
      },
    ],
  };
  const checked = new Date(`${product.checked}T00:00:00Z`)
    .toLocaleDateString(i18n.currentLocale === 'en' ? 'en-GB' : i18n.currentLocale, {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'});
  return (
    <Layout title={copy.title} description={copy.description}>
      <Head>
        {/* The words alone: with the site name after them, search results cut the title. */}
        <title>{copy.title}</title>
        <meta property="og:title" content={copy.title} />
        <script type="application/ld+json">{JSON.stringify(graph)}</script>
      </Head>
      <main className={`container margin-vert--xl ${styles.product}`}>
        <img className={styles.mark} src={mark} alt="" width={64} height={64} />
        <Heading as="h1" id="product">{copy.title}</Heading>
        <p>{copy.intro}</p>
        <p className={styles.actions}>
          <Visit product={product} className="button button--primary button--lg" />
          {product.docs ? (
            <a href={product.docs} target="_blank" rel="noopener">
              <Translate id="ecosystem.docs">Read its documentation</Translate>
              <span className="sr-only"> {translate({id: 'ecosystem.newTab', message: '(opens in a new tab)'})}</span>
            </a>
          ) : null}
        </p>
        {copy.sections.map(([question, answer], index) => (
          <section key={question} aria-labelledby={`q${index + 1}`}>
            <Heading as="h2" id={`q${index + 1}`}>{question}</Heading>
            <p>{answer}</p>
          </section>
        ))}
        <p className={styles.runs}>
          <Translate id="ecosystem.checked" values={{runsOn: runsOnOf(product), date: checked}}>
            {'Runs on: {runsOn}. Checked against its own pages on {date}.'}
          </Translate>
        </p>
        <p className={styles.next}>
          <Link to="/ecosystem/"><Translate id="ecosystem.backToAll">All products from Zaions</Translate></Link>
          <Link to={`/ecosystem/${next.id}/`}><Translate id="ecosystem.nextProduct" values={{name: next.name}}>{'Next: {name}'}</Translate></Link>
        </p>
      </main>
    </Layout>
  );
}
