/**
 * Everything you may need to change in one place.
 * Before going live: replace the emails with real inboxes on your domain, and fill in the
 * partner bank and RC number once they exist. Don't publish claims you can't back up yet.
 */
export const SITE = {
  name: 'Naura',
  tagline: 'Money with aura',
  /**
   * Parent company. Leave null until it is registered with CAC, then set the exact registered name,
   * e.g. 'Ghetto 2 International (G2I) Group Limited (RC 1234567)'. The site hides it while null.
   */
  group: null as string | null,
  /** Legal entity once registered with CAC, e.g. "Naura Technologies Limited (RC 1234567)". */
  company: 'Naura',
  /** Fill in once signed, e.g. "Anchor MFB". Until then the site says "a partner bank licensed by the CBN". */
  partnerBank: null as string | null,
  emails: {
    hello: 'hello@yourdomain.com',
    partners: 'partners@yourdomain.com',
    support: 'support@yourdomain.com',
    privacy: 'privacy@yourdomain.com',
    press: 'press@yourdomain.com',
  },
  city: 'Lagos, Nigeria',
  legalUpdated: '10 December 2026',
  /**
   * Photo for the download section: a hand holding a phone, on a transparent background (PNG/WebP,
   * about 900x1100). Put it in public/img and set the path, e.g. '/img/hand-phone.png'. While null,
   * the section shows the phone drawn in code.
   */
  handPhoto: null as string | null,
} as const;

export const bankLine = SITE.partnerBank
  ? `${SITE.partnerBank}, licensed by the Central Bank of Nigeria`
  : 'a partner bank licensed by the Central Bank of Nigeria';
