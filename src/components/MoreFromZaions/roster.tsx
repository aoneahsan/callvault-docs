import type {ReactNode} from 'react';
import Translate, {translate} from '@docusaurus/Translate';
import roster from '@site/src/data/ecosystem.json';

/** One sibling product, vendored from the ecosystem roster (never CallVault itself). */
export interface Sibling {
  id: string;
  name: string;
  url: string;
  home: boolean;
  line: string;
  runsOn: string;
  category: string;
  checked: string;
  docs?: string;
  visitName?: string;
  kind?: string;
}

/** Every sibling, the owner's main ones first; CallVault filtered out again in case the vendored copy ever carries it. */
export const SIBLINGS: readonly Sibling[] = (roster.products as Sibling[]).filter((product) => product.id !== 'callvault');

/** What a sibling is for, in the language being read; `ecosystem-pages.ts` fails the build when a language lacks it. */
export const lineOf = ({id, line}: Sibling): string => translate({id: `ecosystem.line.${id}`, message: line});

/** Where a sibling runs, in the language being read. */
export const runsOnOf = ({runsOn}: Sibling): string => translate({id: `ecosystem.runsOn.${runsOn}`, message: runsOn});

/** The owner's main products, in his order: the carousel on every page. */
export const MAIN: readonly Sibling[] = SIBLINGS.filter((product) => product.home);

/**
 * The link to a sibling's own site: ours, so do-follow (`noopener` only), in a new tab a screen reader is told about.
 *
 * @param props.product - the sibling
 * @param props.className - optional class
 * @returns the anchor
 */
export function Visit({product, className}: {product: Sibling; className?: string}): ReactNode {
  return (
    <a href={product.url} target="_blank" rel="noopener" className={className}>
      <Translate id="ecosystem.visit" values={{name: product.visitName ?? product.name}}>{'Visit {name}'}</Translate>
      <span className="sr-only"> {translate({id: 'ecosystem.newTab', message: '(opens in a new tab)'})}</span>
    </a>
  );
}
