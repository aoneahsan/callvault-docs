import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {ABOUT_UPDATED, PERSON} from '@site/src/data/about-developer';
import {BUILT, JOURNEY, MORE_LINKS} from '@site/src/data/about-developer-words';
import styles from './about-developer.module.css';

const SITE_URL = 'https://callvault-docs.aoneahsan.com';
const APP_URL = 'https://callvault.aoneahsan.com';
const TITLE = translate({id: 'about.title', message: "About CallVault's developer, Ahsan Mahmood"});
const DESCRIPTION = translate({id: 'about.description', message: 'Who writes CallVault and these docs: Ahsan Mahmood at Zaions. Why he built it, its milestones since June 2026 with the pages for each, and how it is made.'});

/** A day written out in the language being built, always with Western digits. */
const date = (iso: string, month: 'short' | 'long', locale: string): string =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString(locale === 'en' ? 'en-GB' : locale, {day: 'numeric', month, year: 'numeric', timeZone: 'UTC', numberingSystem: 'latn'});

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
  const {i18n: {currentLocale}} = useDocusaurusContext();
  const home = `${SITE_URL}${useBaseUrl('/')}`;
  const page = `${home}about-developer/`;
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage', '@id': `${page}#page`, url: page, name: TITLE, description: DESCRIPTION, inLanguage: currentLocale,
        dateModified: ABOUT_UPDATED, mainEntity: {'@id': PERSON['@id']}, about: {'@id': PERSON['@id']}, breadcrumb: {'@id': `${page}#breadcrumb`},
      },
      PERSON,
      {
        '@type': 'BreadcrumbList', '@id': `${page}#breadcrumb`,
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: translate({id: 'docs.name', message: 'CallVault documentation'}), item: home},
          {'@type': 'ListItem', position: 2, name: translate({id: 'about.kicker', message: 'About the developer'}), item: page},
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
          <p className={styles.kicker}><Translate id="about.kicker">About the developer</Translate></p>
          <Heading as="h1" id="about-title"><Translate id="about.heading">Built by Ahsan Mahmood</Translate></Heading>
          <p className={styles.lead}>
            <Translate id="about.p1">
              {'CallVault and these docs are written by Ahsan Mahmood (aoneahsan), who publishes his products under Zaions. He built CallVault so people can keep their own phone calls on a phone that is honest about what it can hear.'}
            </Translate>
          </p>
          <p className={styles.lead}>
            <Translate id="about.p2">
              {'If you are deciding whether to trust an app with your calls, this page says who made it, why, and what changed on which day.'}
            </Translate>
          </p>
          <div className={styles.actions}>
            <OurLink href="https://aoneahsan.com" className="button button--primary button--lg">
              <Translate id="about.visit">{"Visit Ahsan's portfolio"}</Translate> <span aria-hidden="true">↗</span>
            </OurLink>
            <OurLink href="https://zaions.com/"><Translate id="about.zaions">Zaions, where his products are published</Translate> ↗</OurLink>
          </div>
        </section>

        <section className={styles.block} aria-labelledby="vision">
          <Heading as="h2" id="vision"><Translate id="about.vision">Why CallVault exists</Translate></Heading>
          <p>
            <Translate id="about.p3">
              {'People record their phone calls for their own reasons. Some want a record for security. Others just want to keep a call, the way you might keep a wonderful call with your dad. Ahsan wanted one app that does that for any of those reasons, and he put the aim in one line: “the goal is to provide a working product to end users.”'}
            </Translate>
          </p>
          <p>
            <Translate
              id="about.p4"
              values={{
                link1: <Link to="/getting-started"><Translate id="about.p4.link1">Getting started</Translate></Link>,
                link2: <Link to="/user-guide/sync-backup"><Translate id="about.p4.link2">private cloud backup</Translate></Link>,
              }}>
              {'That is why these docs spend so long on what your phone can and can\'t hear, why {link1} ends with one test call, and why recordings stay on the phone until you turn on {link2}.'}
            </Translate>
          </p>
          <p className={styles.note}>
            <Translate
              id="about.p5"
              values={{
                link1: <Link to="/getting-started/legal-disclaimer"><Translate id="about.p5.link1">Call-recording law</Translate></Link>,
              }}>
              {'Who you record and whose consent you need are for the person recording to settle, under the law where they are. CallVault doesn\'t announce a recording to the other person. This is general information, not legal advice; see {link1}.'}
            </Translate>
          </p>
        </section>

        <section className={styles.block} aria-labelledby="journey">
          <Heading as="h2" id="journey"><Translate id="about.journey">The journey so far</Translate></Heading>
          <p>
            <Translate
              id="about.p6"
              values={{
                link1: <Link to="/changelog"><Translate id="about.p6.link1">changelog</Translate></Link>,
                link2: <OurLink href="https://github.com/aoneahsan/callvault-docs/releases"><Translate id="about.p6.link2">GitHub releases ↗</Translate></OurLink>,
              }}>
              {'Dates are read from the CallVault repositories\' history, the {link1} and the {link2}. Anything that couldn\'t be dated is left out.'}
            </Translate>
          </p>
          <ol className={styles.journey}>
            {JOURNEY.map((m) => (
              <li key={m.date}>
                <time dateTime={m.date}>{date(m.date, 'short', currentLocale)}</time>
                <p>
                  {m.text}
                  {m.doc ? <> <Link to={m.doc.to}>{m.doc.label}</Link></> : null}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.block} aria-labelledby="built">
          <Heading as="h2" id="built"><Translate id="about.built">How CallVault is built</Translate></Heading>
          <dl className={styles.built}>
            {BUILT.map((item) => (
              <div key={item.title}>
                <dt>{item.title}</dt>
                <dd>{item.body}</dd>
              </div>
            ))}
          </dl>
          <p>
            <Translate
              id="about.p7"
              values={{
                link1: <Link to="/architecture/security-privacy"><Translate id="about.p7.link1">Security and privacy</Translate></Link>,
                link2: <Link to="/architecture/pipeline"><Translate id="about.p7.link2">the sync pipeline</Translate></Link>,
              }}>
              {'Where audio lives and who can reach it is on {link1}, and the states a backup moves through are on {link2}.'}
            </Translate>
          </p>
        </section>

        <section className={styles.block} aria-labelledby="more">
          <Heading as="h2" id="more"><Translate id="about.more">More from Ahsan and Zaions</Translate></Heading>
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
          <Heading as="h2" id="contact"><Translate id="about.contact">Contact</Translate></Heading>
          <p>
            <Translate
              id="about.p8"
              values={{
                link1: <OurLink href="https://aoneahsan.com/request"><Translate id="about.p8.link1">the request page on aoneahsan.com ↗</Translate></OurLink>,
                link2: <OurLink href={`${APP_URL}/privacy-policy`}><Translate id="about.p8.link2">Privacy Policy ↗</Translate></OurLink>,
                link3: <Link to="/reference/troubleshooting"><Translate id="about.p8.link3">Troubleshooting</Translate></Link>,
              }}>
              {'To report a bug or ask for a feature, use {link1}. Privacy questions and data requests go to the address in the {link2}, and {link3} answers most recording and backup problems first.'}
            </Translate>
          </p>
          <p className={styles.updated}>
            <Translate
              id="about.p9"
              values={{
                date: <time dateTime={ABOUT_UPDATED}>{date(ABOUT_UPDATED, 'long', currentLocale)}</time>,
              }}>
              {'Last updated {date}'}
            </Translate>
          </p>
        </section>
      </main>
    </Layout>
  );
}
