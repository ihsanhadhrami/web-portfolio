import type { Project } from '@/types';
// Relative, not '@/': vite.config.ts imports this file to build the
// sitemap, and the alias does not exist yet when the config loads.
import { nobelChemistry2024 } from '../content/translations/nobel-chemistry-2024';

/**
 * Portfolio projects. The UI renders entirely from this array — add a
 * new entry here and it appears in the home grid, the projects page,
 * and its own detail route automatically.
 */
export const projects: readonly Project[] = [
  {
    slug: 'growthbridge-store',
    title: 'GrowthBridge Store',
    tagline:
      'A live digital-product store where payment, delivery, invoicing, and refunds run on their own.',
    description:
      "An online store for my own digital products, live since November 2026. A small Cloudflare Worker creates each payment with the CHIP gateway and verifies its signed payment notifications. Make then does everything the buyer receives: it shares the files on Google Drive, creates a one-time Telegram invite, issues a numbered invoice from a Google Docs template, and sends it all by Gmail. Notion is the admin panel, so there is no database to run and no admin login to build. A full refund in the payment portal removes the buyer's access and marks the order refunded, with nobody touching it.",
    category: 'Automation',
    year: 2026,
    role: 'Owner & Developer',
    tech: [
      'Cloudflare Workers',
      'TypeScript',
      'React',
      'Make.com',
      'Notion API',
      'Google Drive',
      'Google Docs',
      'Gmail',
      'Telegram Bot API',
      'CHIP payments',
      'Vitest',
    ],
    highlights: [
      'The first live purchase was delivered about a minute after checkout: files shared, Telegram invite created, invoice issued and emailed.',
      "Refunds are automated end to end: the payment gateway's refund webhook reaches the Worker, and Make removes Drive access, revokes the Telegram invite, and marks the order refunded. Tested on a real purchase.",
      'Nothing is lost if a step fails: a scheduled job re-sends paid orders that were not delivered every 15 minutes, and marks them failed after 24 hours.',
      'Notion checkboxes run the admin jobs: resend access, release extra material, or revoke access by hand.',
      'Payment secrets stay in the Worker, and every notification is signature-checked before anything is delivered.',
    ],
    liveUrl: 'https://growthbridge.my/',
    cover: '/growthbridge-store-cover.png',
    accent: 'emerald',
    outcome: {
      problem:
        'Every sale means sharing files, sending a Telegram invite, and issuing an invoice, and every refund means undoing all of it.',
      result:
        'The first live order was delivered about a minute after checkout. Refunds remove access with nobody touching them.',
      flow: ['Checkout', 'Verify payment', 'Deliver files', 'Invoice', 'Email'],
    },
  },
  {
    slug: 'travel-booking-automation',
    title: 'Travel Agency Booking Automation',
    tagline:
      'Paid client work: one booking form that checks seats, updates the sales records, and briefs the team on Telegram.',
    description:
      'A booking automation built and delivered for a Malaysian travel agency. When a salesperson submits a booking, a Make scenario checks it against the trip availability sheet before writing anything: the number of names matches the number of travellers, the trip and its date exist exactly once, and enough seats are left. Only then does it record the sale, update the seat count, mark the trip full when it sells out, and log the booking for follow-up. The salesperson gets a Telegram message with buttons to confirm the follow-up tasks, and a daily reminder lists what is still pending.',
    category: 'Automation',
    year: 2026,
    role: 'Automation Developer · client project',
    tech: [
      'Make.com',
      'Google Sheets API',
      'Telegram Bot API',
      'Make data stores',
      'Webhooks',
    ],
    highlights: [
      'Blocks overbooking: a booking that would exceed the seats left is stopped before any sheet is changed.',
      'Rejects duplicate form submissions by booking reference.',
      'Each salesperson registers with the Telegram bot and gets their own booking alerts, with buttons for adding customers to the trip group and confirming passports were received.',
      'A daily 9 AM reminder lists the bookings whose follow-up tasks are still open.',
      'Every failure sends a specific alert that says what was written, what was not, and how to fix it, so a half-processed booking never goes unnoticed.',
    ],
    outcome: {
      problem:
        'A booking form that writes straight to the sheets can oversell a trip and lose track of follow-ups.',
      result:
        'Overbookings and duplicate submissions are blocked before any sheet changes, and a 9 AM reminder lists open follow-ups.',
      flow: ['Booking form', 'Check seats', 'Record sale', 'Telegram alert'],
    },
    cover: '/travel-booking-automation-cover.jpg',
    demoVideo: '/travel-booking-automation-demo.mp4',
    accent: 'cyan',
  },
  {
    slug: 'rasid',
    title: 'Rāṣid',
    tagline:
      'An AI-assisted news-brief tool between Malay, English, and Arabic, with the human translator as final reviewer.',
    description:
      'Rāṣid (راصد, "the observer") drafts news briefs between Malay or English and Arabic, in both directions, then checks its own work before a human translator approves it. One LLM pass drafts the translation and a fact table; a separate reviewer pass compares source and translation sentence by sentence; and deterministic checks in code prove that every number and glossary term made it across. The AI drafts and checks. The human decides.',
    category: 'AI App',
    year: 2026,
    role: 'Solo Developer',
    status: 'In progress · evaluation',
    tech: [
      'Python',
      'Claude API',
      'Pydantic',
      'Gradio',
      'SQLite',
      'rapidfuzz',
      'sacrebleu',
      'pytest',
    ],
    highlights: [
      'Works in both directions: Malay and English into Arabic, and Arabic back into Malay or English, each in its own house style.',
      'Deterministic checks with no LLM involved: numbers compared across Arabic-Indic and Western digits, glossary terms enforced both ways, plus length-ratio and fact-table cross-checks.',
      'An independent reviewer pass, separate from drafting, flags omissions, additions, and mistranslations by severity.',
      'Human approval is enforced in the UI: nothing saves without a human-written source assessment, and every run logs review time and edit rate.',
      'Currently in evaluation on public news only: chrF against human gold translations, catch rate on planted errors, and review time against a manual baseline.',
    ],
    repoUrl: 'https://github.com/ihsanhadhrami/Rasid-AI-assisted-translator',
    cover: '/rasid-cover.jpg',
    accent: 'rose',
    outcome: {
      problem:
        'An LLM translation can read well and still drop a number or a glossary term.',
      result:
        'Code checks every number and glossary term, a separate reviewer pass flags errors, and nothing saves without human approval.',
      flow: ['Draft', 'Reviewer pass', 'Code checks', 'Human approval'],
    },
  },
  {
    slug: 'musaid',
    title: 'Musa’id',
    tagline:
      'Cross-lingual support RAG: Arabic and English questions answered from an English-only knowledge base.',
    description:
      'Musa’id (مساعد, "assistant") is a customer-support RAG system that answers questions in Arabic, including Modern Standard Arabic, Gulf, Levantine, and Egyptian dialects, code-switched text, and Arabizi, as well as English, all from a knowledge base written only in English. It ships with a public benchmark, so retrieval quality and answer faithfulness are measured rather than claimed.',
    category: 'AI App',
    year: 2026,
    role: 'Solo Developer',
    status: 'In progress · retrieval evaluation',
    tech: [
      'Python',
      'PostgreSQL',
      'pgvector',
      'Sentence Transformers',
      'bm25s',
      'ranx',
      'Langfuse',
      'Docker',
      'Pydantic',
      'pytest',
    ],
    highlights: [
      'Handles Arabic as people actually type it: Modern Standard Arabic, regional dialects, Arabic–English code-switching, and Arabizi (Arabic in Latin letters).',
      'Designed around hybrid retrieval and reranking over pgvector in PostgreSQL.',
      'LLM tracing and evaluation through self-hosted Langfuse, with every evaluation run saved as its own result file.',
      'Benchmarked, not claimed: on 146 development queries, dense bge-m3 retrieval reaches recall@10 of 0.789, against 0.243 for a BM25 baseline that scores zero on Gulf and Egyptian queries.',
      'Translating the query into English first lifts the same index to 0.873 recall@10, almost all of it on dialect: Gulf rises from 0.672 to 0.883 and Egyptian from 0.710 to 0.884.',
      'Early numbers: they come from the development split, its labels are still being verified, and the held-out test set is not locked yet.',
      'Deliberately scoped: no fine-tuning, agents, or account actions, so retrieval quality stays the thing being measured.',
    ],
    repoUrl: 'https://github.com/ihsanhadhrami/musaid-crosslingual-rag',
    cover: '/musaid-cover.png',
    accent: 'emerald',
    outcome: {
      problem:
        'Customers ask in Gulf, Levantine, or Egyptian Arabic, or in Arabizi, but the knowledge base is written only in English.',
      result:
        'Early development numbers: 0.873 recall@10 with query translation, against 0.243 for a BM25 baseline.',
      flow: ['Question', 'Translate', 'Hybrid retrieval', 'Answer'],
    },
  },
  {
    slug: 'focus-system',
    title: 'Focus System',
    tagline: 'A Pomodoro-style focus timer that turns intention into habit.',
    description:
      'A progressive web app for deep work: focus and break cycles paired with task tracking and session analytics, packaged as an installable, offline-capable timer.',
    category: 'Web App',
    year: 2025,
    role: 'Solo Developer',
    tech: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Recharts',
      'Vite PWA',
      'Vitest',
    ],
    highlights: [
      'Pomodoro-style focus/break timer paired with an integrated task list.',
      'Weekly progress and streak charts visualized with Recharts.',
      'Installable PWA with offline support via a Workbox-powered service worker.',
      'Unit tested with Vitest and jsdom to keep timer logic reliable.',
    ],
    liveUrl: 'https://productivity.ihsanhadhrami.com/',
    cover: '/focus-system-cover.png',
    accent: 'emerald',
  },
  {
    slug: 'zikr',
    title: 'ZIKR',
    tagline:
      'A morning and evening adhkar companion: one dhikr at a time, with a tap counter.',
    description:
      'An installable web app for the morning and evening adhkar (Zikir Pagi & Petang). It shows one dhikr at a time in Arabic with a tasbih-style tap counter, switches between the morning and evening sets by time of day, and tracks streaks so the habit sticks. The interface is in Malay, it works offline, and everything stays on the device: no account, no server-side data.',
    category: 'Web App',
    year: 2026,
    role: 'Solo Developer',
    tech: [
      'HTML',
      'CSS',
      'JavaScript',
      'Service Worker',
      'Web App Manifest',
      'localStorage',
      'Cloudflare Workers',
    ],
    highlights: [
      'One dhikr per screen with a ring-shaped tap counter, swipe navigation, and optional auto-advance when the target count is reached.',
      'Switches between the morning and evening sets automatically (morning runs 4 AM to 4 PM).',
      'Offline-first PWA: a service worker caches the app shell, and it installs to the home screen on Android and iOS.',
      'Tracks daily totals, current and best streaks, and a 7-day view, all stored locally in the browser.',
      'Malay interface with Arabic texts set in Amiri, adjustable Arabic text size, three colour themes, and haptic feedback on each count.',
    ],
    liveUrl: 'https://zikr.ihsanhadhrami.com/',
    cover: '/zikr-cover.png',
    accent: 'violet',
  },
  {
    slug: 'job-listings-scraper',
    title: 'Job Listings Scraper',
    tagline:
      'A Selenium scraper that collapses hours of manual job hunting into one spreadsheet.',
    description:
      'A Python web scraping tool that automatically collects job listings from job boards such as Indeed Malaysia and exports them to a structured Excel file. Built for job seekers who want their search in one place, and for recruiters and analysts doing salary benchmarking, competitive intelligence, and market trend analysis at scale.',
    category: 'Automation',
    year: 2026,
    role: 'Solo Developer',
    tech: ['Python', 'Selenium', 'Pandas', 'openpyxl'],
    highlights: [
      'Turns a 2-3 hour manual search into a run that finishes in minutes.',
      'Exports timestamped Excel files capturing job title, company, location, salary, source, and collection time.',
      'Defensive scraping: handles network faults and missing page elements, and always releases browser resources.',
      'Configuration-driven design with file logging for audit trails.',
    ],
    repoUrl: 'https://github.com/ihsanhadhrami/web_scraping_python',
    cover: '/job-listings-scraper-cover.jpg',
    demoVideo: '/jobs-en.mp4',
    accent: 'blue',
    outcome: {
      problem: 'A manual job search across boards takes 2–3 hours.',
      result:
        'One run finishes in minutes and exports a timestamped Excel file.',
      flow: ['Job boards', 'Scrape', 'Clean', 'Excel'],
    },
  },
  {
    slug: 'ai-business-reports',
    title: 'AI Business Report Generator',
    tagline:
      'CSV in, scheduled HTML performance report out — with optional AI-written insights.',
    description:
      'A Python automation tool that turns raw CSV business data into a structured HTML performance report. It validates the data, calculates KPIs, writes the insight copy, and delivers the report over SMTP on a schedule. It runs fully offline with deterministic local insights by default, and can optionally generate AI commentary through OpenRouter or a locally cached Hugging Face model.',
    category: 'Automation',
    year: 2026,
    role: 'Solo Developer',
    tech: ['Python', 'OpenRouter API', 'Hugging Face', 'SMTP', 'pytest'],
    highlights: [
      'Validates CSV input and fails fast on invalid dates or non-numeric metrics before a report ever goes out.',
      'Calculates KPIs across revenue, sales, customer count, orders, returns, and satisfaction.',
      'AI insights are opt-in: OpenRouter or a cached local model when enabled, deterministic local text when not.',
      'Dry-run mode renders the full HTML report while skipping SMTP, making every run safe to test.',
      'Ships a connectivity diagnostic for OpenRouter that never prints the API key value.',
    ],
    repoUrl: 'https://github.com/ihsanhadhrami/ai-powered-business-reports',
    liveUrl: 'https://aibusinessreports.ihsanhadhrami.com/',
    cover: '/ai-business-reports-cover.jpg',
    accent: 'cyan',
  },
  {
    slug: 'nobel-chemistry-2024-translation',
    title: 'Nobel Chemistry 2024 Translation',
    tagline:
      'An Al Jazeera report on the 2024 Chemistry Nobel, translated from Arabic into Malay and English.',
    description:
      'A personal translation sample. My client translation work involves confidential documents, so this piece uses a public source instead: an Al Jazeera Net report on the 2024 Nobel Prize in Chemistry and AlphaFold 2, translated from Arabic into both Malay and English. It shows the same skills client work needs: carrying scientific terminology, quoted speech, and Arabic news syntax into two very different target languages.',
    category: 'Translation',
    year: 2026,
    role: 'Translator',
    tech: ['Arabic → Malay', 'Arabic → English'],
    highlights: [
      'Rebuilt verb-first Arabic news syntax and dual verb forms such as يأملان and حذرا into natural subject-first Malay and English.',
      'Restructured nationality nouns such as الأميركيان and البريطاني into "The two Americans … along with British Demis Hassabis" and "kedua-dua dari Amerika".',
      'Glossed computational biology as "biologi komputasi (Bioinformatik)" for Malay readers less familiar with the term.',
      'Kept scientific terms and proper nouns consistent across both targets: protein structures, AlphaFold 2, Google DeepMind.',
    ],
    cover: '/nobel-chemistry-2024-translation-cover.jpg',
    accent: 'violet',
    translation: nobelChemistry2024,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
