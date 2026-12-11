import type { SkillGroup } from '@/types';

/**
 * One group per side of the work, led by automation. Tools are only listed
 * when a project or real work backs them: the automation group is the
 * store and the travel-agency booking automation, and the AI group is what
 * Musa'id and Rāṣid actually run on.
 *
 * `brand` values are simple-icons slugs. Skills with no brand mark (a
 * technique or a language pair rather than a product) omit it and
 * render as text.
 */
export const skillGroups: readonly SkillGroup[] = [
  {
    category: 'Business Automation',
    icon: 'Workflow',
    skills: [
      { name: 'Make.com', brand: 'make' },
      { name: 'Google Apps Script', brand: 'googleappsscript' },
      { name: 'Google Sheets', brand: 'googlesheets' },
      { name: 'Google Drive', brand: 'googledrive' },
      { name: 'Gmail', brand: 'gmail' },
      { name: 'Notion API', brand: 'notion' },
      { name: 'Telegram Bot API', brand: 'telegram' },
      { name: 'Webhooks' },
      { name: 'Payment gateways' },
    ],
  },
  {
    category: 'AI Applications',
    icon: 'Sparkles',
    skills: [
      { name: 'Claude API', brand: 'anthropic' },
      { name: 'DeepSeek', brand: 'deepseek' },
      { name: 'OpenRouter', brand: 'openrouter' },
      { name: 'Hugging Face', brand: 'huggingface' },
      { name: 'Sentence Transformers' },
      { name: 'pgvector' },
      { name: 'RAG' },
      { name: 'Retrieval evaluation' },
      { name: 'Prompt engineering' },
    ],
  },
  {
    category: 'Python & Web',
    icon: 'LayoutDashboard',
    skills: [
      { name: 'Python', brand: 'python' },
      { name: 'TypeScript', brand: 'typescript' },
      { name: 'React', brand: 'react' },
      { name: 'Cloudflare Workers', brand: 'cloudflare' },
      { name: 'PostgreSQL', brand: 'postgresql' },
      { name: 'Node.js', brand: 'nodedotjs' },
      { name: 'Next.js', brand: 'nextdotjs' },
      { name: 'Tailwind CSS', brand: 'tailwindcss' },
      { name: 'Vite', brand: 'vite' },
      { name: 'Selenium', brand: 'selenium' },
      { name: 'pandas', brand: 'pandas' },
      { name: 'NumPy', brand: 'numpy' },
      { name: 'pytest', brand: 'pytest' },
      { name: 'REST APIs' },
    ],
  },
  {
    category: 'Language & Translation',
    icon: 'Languages',
    skills: [
      { name: 'Arabic → Malay' },
      { name: 'Arabic → English' },
      { name: 'Arabic NLP' },
      { name: 'Arabic morphology' },
      { name: 'Tokenization' },
      { name: 'Corpus building' },
    ],
  },
];
