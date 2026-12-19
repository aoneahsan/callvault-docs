import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import roster from '@site/src/data/ecosystem.json';
import styles from './styles.module.css';

/** One sibling product, vendored from the ecosystem roster (never CallVault itself). */
export interface Sibling {
  id: string;
  name: string;
  url: string;
  home: boolean;
  line: string;
}

/** Every sibling product, CallVault filtered out a second time in case the vendored copy ever carries it. */
export const SIBLINGS: readonly Sibling[] = (roster.products as Sibling[]).filter((product) => product.id !== 'callvault');

/**
 * One product card. Our products are do-follow under the 2026-11-25 link law, so the link carries `noopener` only.
 *
 * @param props.product - the sibling to show
 * @returns the list item
 */
function Card({product}: {product: Sibling}): ReactNode {
  return (
    <li className={styles.card}>
      <a className={styles.name} href={product.url} target="_blank" rel="noopener">{product.name}</a>
      <p className={styles.line}>{product.line}</p>
    </li>
  );
}

/**
 * "More from Zaions": the products Ahsan Mahmood builds besides CallVault, rendered at build time so crawlers read it.
 *
 * @param props.all - list every sibling (the `/ecosystem` page) instead of the main ones marked for every page
 * @returns the section
 */
export default function MoreFromZaions({all = false}: {all?: boolean}): ReactNode {
  const products = all ? SIBLINGS : SIBLINGS.filter((product) => product.home);
  return (
    <section className={styles.section} aria-labelledby="more-from-zaions" data-cv-ecosystem>
      <div className="container">
        {all ? null : <Heading as="h2" id="more-from-zaions" className={styles.heading}>More from Zaions</Heading>}
        {all ? null : <p className={styles.intro}>Other apps by Ahsan Mahmood. Each is a separate product with its own account; none of them can read your CallVault recordings.</p>}
        <ul className={styles.grid} aria-labelledby="more-from-zaions">
          {products.map((product) => <Card key={product.id} product={product} />)}
        </ul>
        {all ? null : <Link className={styles.all} to="/ecosystem/">See all products from Zaions</Link>}
      </div>
    </section>
  );
}
