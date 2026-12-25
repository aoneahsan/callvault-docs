/**
 * Facts for `/about-developer/`. Every journey date is read from a record named in `source`: `git log` of the
 * callvault and callvault-docs repositories, this site's changelog and the GitHub releases of
 * aoneahsan/callvault-docs. A milestone that can't be dated is left out. Added 21 December 2026.
 */

/** The day this page's words last changed. */
export const ABOUT_UPDATED = '2026-12-21';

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
