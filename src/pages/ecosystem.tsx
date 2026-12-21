import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import MoreFromZaions, {SIBLINGS} from '@site/src/components/MoreFromZaions';

const SITE = 'https://callvault-docs.aoneahsan.com';
const UPDATED = '18 December 2026';

/** `/ecosystem/`: every other product Ahsan Mahmood builds under Zaions, with an ItemList for crawlers. */
export default function Ecosystem(): ReactNode {
  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'More from Zaions',
    url: `${SITE}/ecosystem/`,
    numberOfItems: SIBLINGS.length,
    itemListElement: SIBLINGS.map((product, index) => ({
      '@type': 'ListItem', position: index + 1, name: product.name, url: product.url, description: product.line,
    })),
  };
  return (
    <Layout
      title="More from Zaions: apps by Ahsan Mahmood"
      description={`The ${SIBLINGS.length} other products Ahsan Mahmood builds under Zaions, from Android tools and web apps to developer packages, each with the problem it starts from and a link.`}>
      <Head>
        <script type="application/ld+json">{JSON.stringify(itemList)}</script>
      </Head>
      <main className="container margin-vert--xl">
        <Heading as="h1" id="more-from-zaions">More from Zaions</Heading>
        <p>
          This documentation covers CallVault, one of {SIBLINGS.length + 1} products Ahsan Mahmood builds and publishes under
          Zaions. Below are the other {SIBLINGS.length}, each described by the problem it starts from. They are separate
          apps with their own accounts; none of them can read your CallVault recordings.
        </p>
        <p>
          Built by <a href="https://aoneahsan.com/" target="_blank" rel="noopener">Ahsan Mahmood</a> and published
          by <a href="https://zaions.com/" target="_blank" rel="noopener">Zaions</a>. Last updated {UPDATED}.
        </p>
      </main>
      <MoreFromZaions all />
    </Layout>
  );
}
