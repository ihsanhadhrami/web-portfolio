import type { Service } from '@/types';

/**
 * What I offer, each backed by work on the projects page: the store and the
 * travel-agency booking automation for the first two, Musa'id and Rāṣid for
 * the third, and the translation and support background for the fourth.
 */
export const services: readonly Service[] = [
  {
    id: 'business-automation',
    icon: 'Workflow',
    title: 'Business Process Automation',
    tag: 'Operations',
    description:
      'The repetitive work behind bookings, orders, and follow-ups, moved into automations that check their inputs, update your records, and tell your team what needs doing.',
    deliverables: [
      'Make.com scenarios and Google Apps Script',
      'Google Sheets, Docs, Drive, and Gmail',
      'Telegram alerts and daily reminders',
    ],
  },
  {
    id: 'payments-delivery',
    icon: 'Rocket',
    title: 'Payments, Delivery & Invoicing',
    tag: 'Revenue',
    description:
      'Checkout to inbox without manual steps: verified payments, automatic delivery, numbered invoices, and refunds that remove access on their own.',
    deliverables: [
      'Cloudflare Workers API for payments',
      'Signed webhooks and retry on failure',
      'Notion as the admin panel',
    ],
  },
  {
    id: 'ai-assistants',
    icon: 'Sparkles',
    title: 'AI Assistants & RAG',
    tag: 'AI',
    description:
      'AI that answers from your own documents or drafts from your own sources, measured on a benchmark before it ships, with a human in charge of the final word.',
    deliverables: [
      'Retrieval with recall measured per query type',
      'Deterministic checks around LLM output',
      'Human review built into the workflow',
    ],
  },
  {
    id: 'arabic-english',
    icon: 'Languages',
    title: 'Arabic–English Workflows',
    tag: 'Bilingual',
    description:
      'Automations and AI that work in Arabic as people actually write it, from someone who has supported Arabic and English customers and translates between the two.',
    deliverables: [
      'Arabic and English support content',
      'Arabic dialect and code-switched input',
      'Arabic → English and Malay translation',
    ],
  },
];
