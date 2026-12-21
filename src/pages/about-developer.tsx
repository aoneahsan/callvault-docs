import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {ABOUT_UPDATED, BUILT, JOURNEY, MORE_LINKS, PERSON} from '@site/src/data/about-developer';
import styles from './about-developer.module.css';

const SITE_URL = 'https://callvault-docs.aoneahsan.com';
const APP_URL = 'https://callvault.aoneahsan.com';
const PAGE_URL = `${SITE_URL}/about-developer/`;
const TITLE = "About CallVault's developer, Ahsan Mahmood";
const DESCRIPTION =
  'Who writes CallVault and these docs: Ahsan Mahmood at Zaions. Why he built it, its milestones since June 2026 with the pages for each, and how it is made.';

const date = (iso: string, month: 'short' | 'long'): string =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {day: 'numeric', month, year: 'numeric', timeZone: 'UTC'});

/**
 * A link to one of our own sites: do-follow under the 2026-11-25 link law, so `noopener` only, in a new tab.
 *
 * @param props.href - the absolute address
 * @param props.children - the link text
 * @param props.className - optional class
 * @returns the anchor
 */
function OurLink({href, children, className}: {href: string; children: ReactNode; className?: string}): ReactNode {
  return <a href={href} target="_blank" rel="noopener" className={className}>{children}</a>;
}

/** `/about-developer/`: who builds CallVault, why, the dated journey and how it is built. */
export default function AboutDeveloper(): ReactNode {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage', '@id': `${PAGE_URL}#page`, url: PAGE_URL, name: TITLE, description: DESCRIPTION, inLanguage: 'en',
        dateModified: ABOUT_UPDATED, mainEntity: {'@id': PERSON['@id']}, about: {'@id': PERSON['@id']}, breadcrumb: {'@id': `${PAGE_URL}#breadcrumb`},
      },
      PERSON,
      {
        '@type': 'BreadcrumbList', '@id': `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'CallVault documentation', item: `${SITE_URL}/`},
          {'@type': 'ListItem', position: 2, name: 'About the developer', item: PAGE_URL},
        ],
      },
    ],
  };
  return (
    <Layout title={TITLE} description={DESCRIPTION}>
      <Head>
        <script type="application/ld+json">{JSON.stringify(graph)}</script>
      </Head>
      <main className="container margin-vert--xl">
        <section className={styles.hero} aria-labelledby="about-title">
          <p className={styles.kicker}>About the developer</p>
          <Heading as="h1" id="about-title">Built by Ahsan Mahmood</Heading>
          <p className={styles.lead}>
            CallVault and these docs are written by Ahsan Mahmood (aoneahsan), who publishes his products under Zaions.
            He built CallVault so people can keep their own phone calls on a phone that is honest about what it can hear.
          </p>
          <p className={styles.lead}>
            If you are deciding whether to trust an app with your calls, this page says who made it, why, and what changed
            on which day.
          </p>
          <div className={styles.actions}>
            <OurLink href="https://aoneahsan.com" className="button button--primary button--lg">
              Visit Ahsan&apos;s portfolio <span aria-hidden="true">↗</span>
            </OurLink>
            <OurLink href="https://zaions.com/">Zaions, where his products are published ↗</OurLink>
          </div>
        </section>

        <section className={styles.block} aria-labelledby="vision">
          <Heading as="h2" id="vision">Why CallVault exists</Heading>
          <p>
            People record their phone calls for their own reasons. Some want a record for security. Others just want to
            keep a call, the way you might keep a wonderful call with your dad. Ahsan wanted one app that does that for any
            of those reasons, and he put the aim in one line: &ldquo;the goal is to provide a working product to end
            users.&rdquo;
          </p>
          <p>
            That is why these docs spend so long on what your phone can and can&apos;t hear, why{' '}
            <Link to="/getting-started">Getting started</Link> ends with one test call, and why recordings stay on the phone
            until you turn on <Link to="/user-guide/sync-backup">private cloud backup</Link>.
          </p>
          <p className={styles.note}>
            Who you record and whose consent you need are for the person recording to settle, under the law where they
            are. CallVault doesn&apos;t announce a recording to the other person. This is general information, not legal
            advice; see <Link to="/getting-started/legal-disclaimer">Call-recording law</Link>.
          </p>
        </section>

        <section className={styles.block} aria-labelledby="journey">
          <Heading as="h2" id="journey">The journey so far</Heading>
          <p>
            Dates are read from the CallVault repositories&apos; history, the <Link to="/changelog">changelog</Link> and the{' '}
            <OurLink href="https://github.com/aoneahsan/callvault-docs/releases">GitHub releases ↗</OurLink>. Anything that
            couldn&apos;t be dated is left out.
          </p>
          <ol className={styles.journey}>
            {JOURNEY.map((m) => (
              <li key={m.date}>
                <time dateTime={m.date}>{date(m.date, 'short')}</time>
                <p>
                  {m.text}
                  {m.doc ? <> <Link to={m.doc.to}>{m.doc.label}</Link></> : null}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.block} aria-labelledby="built">
          <Heading as="h2" id="built">How CallVault is built</Heading>
          <dl className={styles.built}>
            {BUILT.map((item) => (
              <div key={item.title}>
                <dt>{item.title}</dt>
                <dd>{item.body}</dd>
              </div>
            ))}
          </dl>
          <p>
            Where audio lives and who can reach it is on <Link to="/architecture/security-privacy">Security and
            privacy</Link>, and the states a backup moves through are on <Link to="/architecture/pipeline">the sync
            pipeline</Link>.
          </p>
        </section>

        <section className={styles.block} aria-labelledby="more">
          <Heading as="h2" id="more">More from Ahsan and Zaions</Heading>
          <ul className={styles.links}>
            {MORE_LINKS.map((link) => (
              <li key={link.href}>
                {link.href.startsWith('/') ? <Link to={link.href}>{link.label}</Link> : <OurLink href={link.href}>{link.label} ↗</OurLink>}
                <span>: {link.line}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.block} aria-labelledby="contact">
          <Heading as="h2" id="contact">Contact</Heading>
          <p>
            To report a bug or ask for a feature, use <OurLink href="https://aoneahsan.com/request">the request page on
            aoneahsan.com ↗</OurLink>. Privacy questions and data requests go to the address in the{' '}
            <OurLink href={`${APP_URL}/privacy-policy`}>Privacy Policy ↗</OurLink>, and{' '}
            <Link to="/reference/troubleshooting">Troubleshooting</Link> answers most recording and backup problems first.
          </p>
          <p className={styles.updated}>
            Last updated <time dateTime={ABOUT_UPDATED}>{date(ABOUT_UPDATED, 'long')}</time>
          </p>
        </section>
      </main>
    </Layout>
  );
}
