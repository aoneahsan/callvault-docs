import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {CURRENT_SURFACE, PLATFORMS, type PlatformId} from '@site/src/data/platforms';
import styles from './apps.module.css';

/** What each surface is for, in CallVault's words. */
const WORDS: Record<PlatformId, {name: string; title: string; text: string; cta: string}> = {
  apk: {
    name: translate({id: 'apps.apk.name', message: 'Android app (signed APK)'}),
    title: translate({id: 'apps.apk.title', message: 'On your Android phone'}),
    text: translate({id: 'apps.apk.text', message: 'Records your own calls and keeps them on the phone. A signed APK from the releases page (an early release), not from Google Play.'}),
    cta: translate({id: 'apps.apk.cta', message: 'Download the APK'}),
  },
  web: {
    name: translate({id: 'apps.web.name', message: 'CallVault website'}),
    title: translate({id: 'apps.web.title', message: 'In your browser'}),
    text: translate({id: 'apps.web.text', message: 'Your web library: only the recordings you chose to back up, and nothing else.'}),
    cta: translate({id: 'apps.web.cta', message: 'Open the website'}),
  },
  docs: {
    name: translate({id: 'apps.docs.name', message: 'Documentation'}),
    title: translate({id: 'apps.docs.title', message: 'These docs'}),
    text: translate({id: 'apps.docs.text', message: 'Recording, backup, privacy, and the answers people ask first.'}),
    cta: translate({id: 'apps.docs.cta', message: 'Read the docs'}),
  },
};

/** `/apps`: "Get CallVault", every released surface from `src/data/platforms.ts`. */
export default function Apps(): ReactNode {
  const title = translate({id: 'apps.title', message: 'Get CallVault'});
  return (
    <Layout
      title={title}
      description={translate({id: 'apps.description', message: 'Every place CallVault is released: the Android app as a signed APK you install yourself, the website with its signed-in web library, and these docs.'})}>
      <main className="container margin-vert--xl">
        <Heading as="h1">{title}</Heading>
        <p className={styles.lead}>
          <Translate id="apps.lead">Record on your Android phone, look back from the web library, and keep these docs a tab away.</Translate>
        </p>
        <div className={styles.grid}>
          {PLATFORMS.map((platform) => {
            const words = WORDS[platform.id];
            return (
              <article key={platform.id} className={styles.card}>
                <span className={styles.kicker}>{words.name}</span>
                <Heading as="h2" className={styles.title}>{words.title}</Heading>
                <p>{words.text}</p>
                {platform.id === CURRENT_SURFACE
                  ? <span className={styles.here}><Translate id="apps.here">You're reading it</Translate></span>
                  : <Link className={platform.primary ? 'button button--primary' : 'button button--secondary'} href={platform.href}>{words.cta}</Link>}
              </article>
            );
          })}
        </div>
      </main>
    </Layout>
  );
}
