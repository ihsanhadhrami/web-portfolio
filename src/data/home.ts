/**
 * Homepage-only content. Kept here rather than inside the section
 * components so copy and figures can change without touching layout code.
 *
 * Every figure must already be backed by a project's description or
 * highlights in projects.ts, or by the bio in constants/site.ts.
 */

/** Checkout-to-delivery time of the store's first live order. */
export const DELIVERY_TIME = '~1 min';

/** Cycled in the glass panel beside the hero headline. */
export const HERO_CAPABILITIES = [
  'Payments & delivery',
  'Invoicing & refunds',
  'Booking checks',
  'Telegram alerts',
  'Arabic–English RAG',
  'LLM translation review',
] as const;

/** Platforms the shipped work runs on; `slug` is a simple-icons slug. */
export const HERO_TOOLS = [
  { slug: 'make', name: 'Make' },
  { slug: 'cloudflare', name: 'Cloudflare Workers' },
  { slug: 'notion', name: 'Notion' },
  { slug: 'telegram', name: 'Telegram' },
  { slug: 'googlesheets', name: 'Google Sheets' },
  { slug: 'gmail', name: 'Gmail' },
  { slug: 'python', name: 'Python' },
  { slug: 'anthropic', name: 'Claude' },
  { slug: 'postgresql', name: 'PostgreSQL' },
  { slug: 'typescript', name: 'TypeScript' },
] as const;

export interface HomeStat {
  readonly value: string;
  readonly label: string;
  readonly title: string;
  readonly body: string;
}

/** The About section's results, in the order the ring plays them. */
export const ABOUT_STATS: readonly HomeStat[] = [
  {
    value: DELIVERY_TIME,
    label: 'Checkout to delivery',
    title: 'Paid, delivered, invoiced.',
    body: 'My own store takes the payment, shares the files, sends the Telegram invite, and emails a numbered invoice. The first live order was delivered about a minute after checkout.',
  },
  {
    value: '0',
    label: 'Manual steps per refund',
    title: 'Refunds that undo themselves.',
    body: 'A refund in the payment portal removes Drive access, revokes the invite, and marks the order refunded, with nobody touching it.',
  },
  {
    value: '15 min',
    label: 'Retry cycle for unsent orders',
    title: 'Nothing lost on a bad day.',
    body: 'A scheduled job re-sends paid orders that were not delivered every 15 minutes, and marks them failed after 24 hours.',
  },
  {
    value: 'Paid',
    label: 'Client work in production',
    title: 'Client work, live.',
    body: 'For a Malaysian travel agency, every booking is checked against the seats left before any sheet changes, and the team is briefed on Telegram.',
  },
  {
    value: '0.873',
    label: 'Recall@10, early dev split',
    title: 'Arabic AI, measured.',
    body: 'Musa’id answers Arabic and dialect questions from an English-only knowledge base, with retrieval benchmarked per dialect instead of claimed.',
  },
  {
    value: '2+ yrs',
    label: 'Bilingual customer support',
    title: 'Arabic and English, every day.',
    body: 'Alongside automation, I work in bilingual Arabic–English customer support across MENA and EMEA, with 2+ years in the role.',
  },
];
