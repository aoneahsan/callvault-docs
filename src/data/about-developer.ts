/**
 * Facts for `/about-developer/`. Every journey date is read from a record named in `source`: `git log` of the
 * callvault and callvault-docs repositories, this site's changelog and the GitHub releases of
 * aoneahsan/callvault-docs. A milestone that can't be dated is left out. Added 21 December 2026.
 */

/** The day this page's words last changed. */
export const ABOUT_UPDATED = '2026-12-21';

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
    text: 'Work starts. The first day holds the Flutter app, the hosted backend and the first native capture engine, which records on the microphone path and imports from another recorder\'s folder.',
    doc: {label: 'Recording your calls', to: '/user-guide/recording'},
    source: 'callvault git 47d2a62, d78edd1',
  },
  {
    date: '2026-06-23',
    text: 'Roles checked by the server, audited server functions and the first web admin dashboard.',
    doc: {label: 'Roles and access', to: '/admin-guide/roles'},
    source: 'callvault git c4db0de, 164dcbe',
  },
  {
    date: '2026-07-22',
    text: 'Version 1.2.0, and these docs go online.',
    doc: {label: 'Changelog', to: '/changelog'},
    source: 'changelog v1.2.0; callvault-docs git d48c734',
  },
  {
    date: '2026-09-17',
    text: 'The backend goes live: backup as private files, and the Free, Pro and Family plans.',
    doc: {label: 'Plans and Family', to: '/user-guide/plans-and-family'},
    source: 'callvault git 2391cc5, fdfdb86',
  },
  {
    date: '2026-09-23',
    text: 'The first signed APK reaches the releases page: v1.3.0, a prerelease for device testing, with its SHA256SUMS file.',
    doc: {label: 'Install CallVault', to: '/getting-started/install'},
    source: 'GitHub release v1.3.0',
  },
  {
    date: '2026-09-26',
    text: 'v1.4.0 carries the CallVault monogram, a C holding a V with a coral record dot, and replaces 1.3.0 as the prerelease.',
    doc: {label: 'Changelog', to: '/changelog'},
    source: 'GitHub release v1.4.0; changelog',
  },
  {
    date: '2026-10-29',
    text: 'Paid plans by request, with an administrator confirming payment and every grant in the audit log.',
    doc: {label: 'Plans and releases', to: '/admin-guide/plans-and-releases'},
    source: 'callvault git 48c67f0',
  },
  {
    date: '2026-11-07',
    text: 'The comparison guides open, one for moving from each of 11 other recorders.',
    doc: {label: 'Moving from another recorder', to: '/compare'},
    source: 'callvault git e03943e',
  },
  {
    date: '2026-11-13',
    text: 'Businesses can license CallVault under their own name.',
    doc: {label: 'White-label', to: '/white-label'},
    source: 'callvault git 72873bf',
  },
  {
    date: '2026-11-22',
    text: 'The open platform goes live: a read-only API, a connection for AI assistants, webhooks and two-step sign-in.',
    doc: {label: 'CallVault for developers', to: '/developers'},
    source: 'callvault git 679c996',
  },
  {
    date: '2026-12-18',
    text: 'This docs home is rewritten with a Start here path and the popular guides, beside More from Zaions.',
    source: 'callvault-docs git b83d7d6',
  },
];

/** "How it is built", in plain words; each line is true of the shipped product. */
export const BUILT: readonly {title: string; body: string}[] = [
  {
    title: 'One codebase, a native recorder',
    body: 'Flutter builds the Android app and the web library from one codebase. The recorder itself is native Kotlin, where Android exposes call state and the microphone.',
  },
  {
    title: 'The phone is the source of truth',
    body: 'A SQLite database on the phone holds every recording, so the library works offline, and no phone copy is removed before it is synced and its checksum verified.',
  },
  {
    title: 'Private files, owner-scoped rows',
    body: 'Backed-up audio is stored as private files reached only through signed-in server functions. Each recording belongs to the account that made it.',
  },
  {
    title: 'Docs that state the limits',
    body: 'These pages say where capture depends on the phone, that there is no end-to-end encryption, and that an administrator can reach backed-up audio.',
  },
  {
    title: 'No third-party ads',
    body: 'Analytics count screens and features and never receive recordings, notes, numbers or names.',
  },
  {
    title: 'Released outside Google Play',
    body: 'A signed APK with a SHA256SUMS file, and an updater that checks the signing certificate before Android installs anything.',
  },
];

/** "More from Ahsan and Zaions": all ours, so every link is do-follow. */
export const MORE_LINKS: readonly {href: string; label: string; line: string}[] = [
  {href: '/ecosystem/', label: 'More from Zaions', line: 'the other products he builds, one line each.'},
  {href: 'https://aoneahsan.com/projects', label: 'His projects on aoneahsan.com', line: 'every product with its own page.'},
  {href: 'https://aoneahsan.com/projects/com.aoneahsan.callvault', label: 'The CallVault project page', line: 'CallVault on his portfolio.'},
  {href: 'https://zaions.com/', label: 'zaions.com', line: 'where his products are published.'},
  {href: 'https://github.com/aoneahsan', label: 'GitHub', line: 'including this site\'s source and the APK releases.'},
  {href: 'https://www.linkedin.com/in/aoneahsan', label: 'LinkedIn', line: 'his profile.'},
];

/** The Person node, from projects-finalization-record/ecosystem/owner-profile.json (read 21 December 2026). */
export const PERSON = {
  '@type': 'Person',
  '@id': 'https://aoneahsan.com/#person',
  name: 'Ahsan Mahmood',
  alternateName: ['Ahsan', 'aoneahsan', 'a1ahsan', 'A1 Ahsan', 'AOne Ahsan'],
  url: 'https://aoneahsan.com',
  jobTitle: 'Founder and developer, Zaions',
  sameAs: [
    'https://aoneahsan.com',
    'https://zaions.com',
    'https://github.com/aoneahsan',
    'https://www.linkedin.com/in/aoneahsan',
    'https://www.npmjs.com/~aoneahsan',
    'https://www.upwork.com/freelancers/aoneahsan',
    'https://orcid.org/0009-0006-2311-8687',
  ],
} as const;
