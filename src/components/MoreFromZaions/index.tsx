import {useCallback, useEffect, useRef, useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Heading from '@theme/Heading';
import {lineOf, MAIN, Visit, type Sibling} from './roster';
import styles from './styles.module.css';

const SLIDE_MS = 10_000;

/** One product in the carousel. */
function Card({product}: {product: Sibling}): ReactNode {
  return (
    <li className={styles.card}>
      <img className={styles.mark} src={useBaseUrl(`/img/ecosystem/${product.id}.svg`)} alt="" width={44} height={44} loading="lazy" />
      <p className={styles.name}>{product.name}</p>
      <p className={styles.line}>{lineOf(product)}</p>
      <p className={styles.links}>
        <Visit product={product} />
        <Link to={`/ecosystem/${product.id}/`}>
          <Translate id="ecosystem.details">Details</Translate>
          <span className="sr-only"> {translate({id: 'ecosystem.detailsAbout', message: 'about {name}'}, {name: product.name})}</span>
        </Link>
      </p>
    </li>
  );
}

/** Where the list stands, and moving it; distances are signed so right-to-left pages work too. */
function useTrack(): {list: React.RefObject<HTMLUListElement | null>; at: number; go: (step: 1 | -1) => void; settle: () => void} {
  const list = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState(0);
  const offset = (node: HTMLUListElement, card: Element): number => {
    const [edge, box] = [node.getBoundingClientRect(), card.getBoundingClientRect()];
    return getComputedStyle(node).direction === 'rtl' ? box.right - edge.right : box.left - edge.left;
  };
  const current = useCallback((node: HTMLUListElement): number => {
    const gaps = [...node.children].map((card) => Math.abs(offset(node, card)));
    return gaps.indexOf(Math.min(...gaps));
  }, []);
  const go = useCallback((step: 1 | -1) => {
    const node = list.current;
    if (!node) return;
    const atEnd = Math.abs(node.scrollLeft) + node.clientWidth >= node.scrollWidth - 4;
    const to = step === 1 && atEnd ? 0 : (current(node) + step + MAIN.length) % MAIN.length;
    const card = node.children[to];
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (card) node.scrollBy({left: offset(node, card), behavior: still ? 'auto' : 'smooth'});
  }, [current]);
  const settle = useCallback(() => {
    if (list.current) setAt(current(list.current));
  }, [current]);
  return {list, at, go, settle};
}

/**
 * "More from Zaions" above the footer of every docs page: the owner's main products, rendered at build time so crawlers
 * read them. It moves every ten seconds and rests under the pointer, under focus, in a hidden tab and with reduced motion.
 *
 * @returns the section
 */
export default function MoreFromZaions(): ReactNode {
  const {list, at, go, settle} = useTrack();
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true);
    return () => clearTimeout(timer.current);
  }, []);
  useEffect(() => {
    if (paused || held) return undefined;
    const slide = setInterval(() => {
      if (!document.hidden) go(1);
    }, SLIDE_MS);
    return () => clearInterval(slide);
  }, [paused, held, go]);

  const toggle = paused
    ? translate({id: 'ecosystem.play', message: 'Let the products move'})
    : translate({id: 'ecosystem.pause', message: 'Stop the products moving'});
  return (
    <section
      className={styles.section}
      aria-roledescription="carousel"
      aria-labelledby="more-from-zaions"
      data-cv-ecosystem
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}>
      <div className="container">
        <div className={styles.head}>
          <div>
            <Heading as="h2" id="more-from-zaions" className={styles.heading}>
              <Translate id="ecosystem.title">More from Zaions</Translate>
            </Heading>
            <p className={styles.intro}>
              <Translate id="ecosystem.note">
                Other apps by Ahsan Mahmood. Each is a separate product with its own account; none of them can read your CallVault recordings.
              </Translate>
            </p>
          </div>
          <div className={styles.controls}>
            <span className={styles.position}>
              {translate({id: 'ecosystem.position', message: '{n} of {total}'}, {n: at + 1, total: MAIN.length})}
            </span>
            <button type="button" className={styles.turn} onClick={() => go(-1)} aria-label={translate({id: 'ecosystem.previous', message: 'Previous product'})}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
            </button>
            <button type="button" onClick={() => setPaused(!paused)} aria-label={toggle}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={paused ? 'M8 5l11 7-11 7z' : 'M8 5v14M16 5v14'} /></svg>
            </button>
            <button type="button" className={styles.turn} onClick={() => go(1)} aria-label={translate({id: 'ecosystem.next', message: 'Next product'})}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>
        <ul
          ref={list}
          className={styles.track}
          aria-live={paused ? 'polite' : 'off'}
          onScroll={() => {
            clearTimeout(timer.current);
            timer.current = setTimeout(settle, 120);
          }}>
          {MAIN.map((product) => <Card key={product.id} product={product} />)}
        </ul>
        <Link className={styles.all} to="/ecosystem/"><Translate id="ecosystem.all">See all products from Zaions</Translate></Link>
      </div>
    </section>
  );
}
