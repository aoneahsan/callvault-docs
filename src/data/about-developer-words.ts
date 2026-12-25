import {translate} from '@docusaurus/Translate';

/**
 * The dated journey, how CallVault is built and the closing links of `/about-developer/`. Apart from
 * `about-developer.ts`, which the site's configuration reads in Node, where `translate` can't be loaded.
 */

/** One dated milestone, the docs page that covers it, and where the date comes from. */
export interface Milestone {
  date: string;
  text: string;
  /** A page on this site that documents the milestone, when one exists. */
  doc?: {label: string; to: string};
  source: string;
}

export const JOURNEY: readonly Milestone[] = [
  {
    date: '2026-06-22',
    text: translate({id: 'about.journey.2026-06-22', message: 'Work starts. The first day holds the Flutter app, the hosted backend and the first native capture engine, which records on the microphone path and imports from another recorder\'s folder.'}),
    doc: {label: translate({id: 'about.journey.2026-06-22.link', message: 'Recording your calls'}), to: '/user-guide/recording'},
    source: 'callvault git 47d2a62, d78edd1',
  },
  {
    date: '2026-06-23',
    text: translate({id: 'about.journey.2026-06-23', message: 'Roles checked by the server, audited server functions and the first web admin dashboard.'}),
    doc: {label: translate({id: 'about.journey.2026-06-23.link', message: 'Roles and access'}), to: '/admin-guide/roles'},
    source: 'callvault git c4db0de, 164dcbe',
  },
  {
    date: '2026-07-22',
    text: translate({id: 'about.journey.2026-07-22', message: 'Version 1.2.0, and these docs go online.'}),
    doc: {label: translate({id: 'about.journey.2026-07-22.link', message: 'Changelog'}), to: '/changelog'},
    source: 'changelog v1.2.0; callvault-docs git d48c734',
  },
  {
    date: '2026-09-17',
    text: translate({id: 'about.journey.2026-09-17', message: 'The backend goes live: backup as private files, and the Free, Pro and Family plans.'}),
    doc: {label: translate({id: 'about.journey.2026-09-17.link', message: 'Plans and Family'}), to: '/user-guide/plans-and-family'},
    source: 'callvault git 2391cc5, fdfdb86',
  },
  {
    date: '2026-09-23',
    text: translate({id: 'about.journey.2026-09-23', message: 'The first signed APK reaches the releases page: v1.3.0, a prerelease for device testing, with its SHA256SUMS file.'}),
    doc: {label: translate({id: 'about.journey.2026-09-23.link', message: 'Install CallVault'}), to: '/getting-started/install'},
    source: 'GitHub release v1.3.0',
  },
  {
    date: '2026-09-26',
    text: translate({id: 'about.journey.2026-09-26', message: 'v1.4.0 carries the CallVault monogram, a C holding a V with a coral record dot, and replaces 1.3.0 as the prerelease.'}),
    doc: {label: translate({id: 'about.journey.2026-09-26.link', message: 'Changelog'}), to: '/changelog'},
    source: 'GitHub release v1.4.0; changelog',
  },
  {
    date: '2026-10-29',
    text: translate({id: 'about.journey.2026-10-29', message: 'Paid plans by request, with an administrator confirming payment and every grant in the audit log.'}),
    doc: {label: translate({id: 'about.journey.2026-10-29.link', message: 'Plans and releases'}), to: '/admin-guide/plans-and-releases'},
    source: 'callvault git 48c67f0',
  },
  {
    date: '2026-11-07',
    text: translate({id: 'about.journey.2026-11-07', message: 'The comparison guides open, one for moving from each of 11 other recorders.'}),
    doc: {label: translate({id: 'about.journey.2026-11-07.link', message: 'Moving from another recorder'}), to: '/compare'},
    source: 'callvault git e03943e',
  },
  {
    date: '2026-11-13',
    text: translate({id: 'about.journey.2026-11-13', message: 'Businesses can license CallVault under their own name.'}),
    doc: {label: translate({id: 'about.journey.2026-11-13.link', message: 'White-label'}), to: '/white-label'},
    source: 'callvault git 72873bf',
  },
  {
    date: '2026-11-22',
    text: translate({id: 'about.journey.2026-11-22', message: 'The open platform goes live: a read-only API, a connection for AI assistants, webhooks and two-step sign-in.'}),
    doc: {label: translate({id: 'about.journey.2026-11-22.link', message: 'CallVault for developers'}), to: '/developers'},
    source: 'callvault git 679c996',
  },
  {
    date: '2026-12-18',
    text: translate({id: 'about.journey.2026-12-18', message: 'This docs home is rewritten with a Start here path and the popular guides, beside More from Zaions.'}),
    source: 'callvault-docs git b83d7d6',
  },
];

/** "How it is built", in plain words; each line is true of the shipped product. */
export const BUILT: readonly {title: string; body: string}[] = [
  {
    title: translate({id: 'about.built.1', message: 'One codebase, a native recorder'}),
    body: translate({id: 'about.built.1.body', message: 'Flutter builds the Android app and the web library from one codebase. The recorder itself is native Kotlin, where Android exposes call state and the microphone.'}),
  },
  {
    title: translate({id: 'about.built.2', message: 'The phone is the source of truth'}),
    body: translate({id: 'about.built.2.body', message: 'A SQLite database on the phone holds every recording, so the library works offline, and no phone copy is removed before it is synced and its checksum verified.'}),
  },
  {
    title: translate({id: 'about.built.3', message: 'Private files, owner-scoped rows'}),
    body: translate({id: 'about.built.3.body', message: 'Backed-up audio is stored as private files reached only through signed-in server functions. Each recording belongs to the account that made it.'}),
  },
  {
    title: translate({id: 'about.built.4', message: 'Docs that state the limits'}),
    body: translate({id: 'about.built.4.body', message: 'These pages say where capture depends on the phone, that there is no end-to-end encryption, and that an administrator can reach backed-up audio.'}),
  },
  {
    title: translate({id: 'about.built.5', message: 'No third-party ads'}),
    body: translate({id: 'about.built.5.body', message: 'Analytics count screens and features and never receive recordings, notes, numbers or names.'}),
  },
  {
    title: translate({id: 'about.built.6', message: 'Released outside Google Play'}),
    body: translate({id: 'about.built.6.body', message: 'A signed APK with a SHA256SUMS file, and an updater that checks the signing certificate before Android installs anything.'}),
  },
];

/** "More from Ahsan and Zaions": all ours, so every link is do-follow. */
export const MORE_LINKS: readonly {href: string; label: string; line: string}[] = [
  {
    href: '/ecosystem/',
    label: translate({id: 'about.more.1', message: 'More from Zaions'}),
    line: translate({id: 'about.more.1.line', message: 'the other products he builds, one line each.'}),
  },
  {
    href: 'https://aoneahsan.com/projects',
    label: translate({id: 'about.more.2', message: 'His projects on aoneahsan.com'}),
    line: translate({id: 'about.more.2.line', message: 'every product with its own page.'}),
  },
  {
    href: 'https://aoneahsan.com/projects/com.aoneahsan.callvault',
    label: translate({id: 'about.more.3', message: 'The CallVault project page'}),
    line: translate({id: 'about.more.3.line', message: 'CallVault on his portfolio.'}),
  },
  {
    href: 'https://zaions.com/',
    label: translate({id: 'about.more.4', message: 'zaions.com'}),
    line: translate({id: 'about.more.4.line', message: 'where his products are published.'}),
  },
  {
    href: 'https://github.com/aoneahsan',
    label: translate({id: 'about.more.5', message: 'GitHub'}),
    line: translate({id: 'about.more.5.line', message: 'including this site\'s source and the APK releases.'}),
  },
  {
    href: 'https://www.linkedin.com/in/aoneahsan',
    label: translate({id: 'about.more.6', message: 'LinkedIn'}),
    line: translate({id: 'about.more.6.line', message: 'his profile.'}),
  },
];
