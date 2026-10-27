/**
 * Site-wide constants for www.kosrenovasi.com (Hub 2).
 *
 * Author persona is DELIBERATELY different from Hub 1 — different name,
 * different background, different LinkedIn. Anti-PBN: each hub has its
 * own real-feeling editor.
 *
 * BINA+ link policy here uses different semantic naming and a different
 * anchor mix than Hub 1, on purpose, so the templates don't fingerprint.
 */

export const SITE = {
  name: 'Kos Renovate',
  tagline: 'Harga sebenar untuk renovate rumah di Malaysia.',
  taglineEn: 'Real renovation prices in Malaysia. Updated quarterly.',
  url: 'https://www.kosrenovasi.com',
  defaultLocale: 'ms',
  locales: ['ms', 'en'] as const,
  author: {
    name: 'Hafiz Roslan',
    role: 'Quantity Surveyor (Ind.)',
    bio: 'Eight years on construction sites in Selangor and Johor before this. Now writes about what renovations actually cost — line by line, before the markup.',
    image: '/authors/hafiz.jpg',
    linkedin: 'https://www.linkedin.com/in/hafiz-roslan-qs/',
  },
  social: {
    instagram: 'https://www.instagram.com/kosrenovate',
  },
  analytics: {
    plausibleDomain: 'kosrenovate.my',
  },
} as const;

/**
 * Single contractor benchmark used in price tables.
 * Anti-PBN policy still applies: max 1 follow link per page (rendered by
 * <BinaQuoteCallout/>). Different anchor mix from Hub 1.
 */
// Hub-identifying pre-fill so Najiha can attribute the lead the moment the message lands.
// Malay-leaning to match this hub's voice (Hafiz, ex-QS, cost-focused audience).
const WA_PREFILL = "Hai BINA+! Saya jumpa korang dari Kos Renovate — boleh bincang pasal sebut harga renovate?";

export const BENCHMARK = {
  url: 'https://binaplusdesign.my/',
  whatsapp: `https://wa.me/60193428981?text=${encodeURIComponent(WA_PREFILL)}`,
  name: 'BINA+',
  fullName: 'BINA+ Design & Build',
  city: 'Shah Alam, Selangor',
  // Hub 2 mix tilts toward partial/generic and naked URL — not branded.
  // Different distribution from Hub 1 = different fingerprint.
  anchors: [
    { text: 'BINA+', type: 'branded' },
    { text: 'binaplusdesign.my', type: 'naked' },
    { text: 'a Shah Alam contractor', type: 'generic' },
    { text: 'one Klang Valley design-and-build firm', type: 'generic' },
    { text: 'a working contractor in Selangor', type: 'partial' },
    { text: 'their published rate card', type: 'partial' },
    { text: 'this Selangor renovation team', type: 'partial' },
  ] as const,
} as const;

export type Locale = (typeof SITE.locales)[number];
