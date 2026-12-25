import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
import {useHistory, useLocation} from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useIsBrowser from '@docusaurus/useIsBrowser';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';
import {lineOf, runsOnOf, SIBLINGS, Visit, type Sibling} from '@site/src/components/MoreFromZaions/roster';
import roster from '@site/src/data/ecosystem.json';
import styles from './ecosystem.module.css';

type View = 'grid' | 'list' | 'table';
const VIEWS: readonly View[] = ['grid', 'list', 'table'];

const label = (view: View): string => ({
  grid: translate({id: 'ecosystem.view.grid', message: 'Cards'}),
  list: translate({id: 'ecosystem.view.list', message: 'List'}),
  table: translate({id: 'ecosystem.view.table', message: 'Table'}),
})[view];

function Details({product}: {product: Sibling}): ReactNode {
  return (
    <Link to={`/ecosystem/${product.id}/`}>
      <Translate id="ecosystem.details">Details</Translate>
      <span className="sr-only"> {translate({id: 'ecosystem.detailsAbout', message: 'about {name}'}, {name: product.name})}</span>
    </Link>
  );
}

function Item({product}: {product: Sibling}): ReactNode {
  return (
    <li className={styles.item}>
      <img className={styles.mark} src={useBaseUrl(`/img/ecosystem/${product.id}.svg`)} alt="" width={48} height={48} loading="lazy" />
      <Heading as="h2" id={product.id}>{product.name}</Heading>
      <p>{lineOf(product)}</p>
      <p className={styles.runs}>{runsOnOf(product)}</p>
      <div className={styles.links}><Visit product={product} /><Details product={product} /></div>
    </li>
  );
}

function Table(): ReactNode {
  return (
    <div className={styles.scroll} tabIndex={0} role="region" aria-labelledby="more-from-zaions">
      <table>
        <thead>
          <tr>
            <th scope="col"><Translate id="ecosystem.column.product">Product</Translate></th>
            <th scope="col"><Translate id="ecosystem.column.line">Where it helps</Translate></th>
            <th scope="col"><Translate id="ecosystem.column.runsOn">Runs on</Translate></th>
            <th scope="col"><Translate id="ecosystem.column.links">Links</Translate></th>
          </tr>
        </thead>
        <tbody>
          {SIBLINGS.map((product) => (
            <tr key={product.id}>
              <th scope="row">{product.name}</th>
              <td>{lineOf(product)}</td>
              <td>{runsOnOf(product)}</td>
              <td><Visit product={product} /><Details product={product} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** `/ecosystem/`: every other product Ahsan Mahmood builds under Zaions, as cards, rows or a table (`?view=`). */
export default function Ecosystem(): ReactNode {
  const {siteConfig, i18n} = useDocusaurusContext();
  const {search} = useLocation();
  const history = useHistory();
  const asked = useIsBrowser() ? new URLSearchParams(search).get('view') : null;
  const view = VIEWS.find((one) => one === asked) ?? 'grid';
  const page = `${siteConfig.url}${useBaseUrl('/ecosystem/')}`;
  const others = SIBLINGS.length;
  const updated = new Date(`${roster.vendoredOn}T00:00:00Z`)
    .toLocaleDateString(i18n.currentLocale === 'en' ? 'en-GB' : i18n.currentLocale, {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'});
  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'More from Zaions',
    url: page,
    numberOfItems: others,
    itemListElement: SIBLINGS.map((product, index) => ({
      '@type': 'ListItem', position: index + 1, name: product.name, url: `${page}${product.id}/`, description: lineOf(product),
    })),
  };
  return (
    <Layout
      title={translate({id: 'ecosystem.page.title', message: 'More from Zaions: apps by Ahsan Mahmood'})}
      description={translate({
        id: 'ecosystem.page.description',
        message: 'The {others} other products Ahsan Mahmood builds under Zaions, from Android tools and web apps to developer packages, each with the problem it starts from and a link.',
      }, {others})}>
      <Head>
        <script type="application/ld+json">{JSON.stringify(itemList)}</script>
      </Head>
      <main className="container margin-vert--xl">
        <Heading as="h1" id="more-from-zaions"><Translate id="ecosystem.title">More from Zaions</Translate></Heading>
        <p className={styles.lede}>
          <Translate id="ecosystem.page.lede" values={{count: others + 1, others}}>
            {'This documentation covers CallVault, one of {count} products Ahsan Mahmood builds and publishes under Zaions. Below are the other {others}, each described by the problem it starts from. They are separate apps with their own accounts; none of them can read your CallVault recordings.'}
          </Translate>
        </p>
        <div className={styles.views} role="group" aria-label={translate({id: 'ecosystem.views', message: 'How to show the products'})}>
          {VIEWS.map((one) => (
            <button key={one} type="button" aria-pressed={one === view} onClick={() => history.replace({search: one === 'grid' ? '' : `?view=${one}`})}>
              {label(one)}
            </button>
          ))}
        </div>
        <section aria-labelledby="more-from-zaions" data-cv-ecosystem>
          {view === 'table'
            ? <Table />
            : <ul className={view === 'list' ? styles.list : styles.grid}>{SIBLINGS.map((product) => <Item key={product.id} product={product} />)}</ul>}
        </section>
        <p className="margin-top--lg">
          <Translate
            id="ecosystem.page.builtBy"
            values={{
              ahsan: <a href="https://aoneahsan.com/" target="_blank" rel="noopener">Ahsan Mahmood</a>,
              zaions: <a href="https://zaions.com/" target="_blank" rel="noopener">Zaions</a>,
              date: updated,
            }}>
            {'Built by {ahsan} and published by {zaions}. Last updated {date}.'}
          </Translate>
        </p>
      </main>
    </Layout>
  );
}
