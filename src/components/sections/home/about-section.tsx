import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { projects } from '@/data/projects';
import { publishedArticles } from '@/data/articles';
import { Reveal } from '@/components/animations/reveal';
import { SnapSection } from './snap-section';

/**
 * Counts are derived from the data rather than typed in, so they cannot
 * drift out of date the next time a project or article is added.
 */
const STATS = [
  { value: String(projects.length), label: 'Projects' },
  { value: String(publishedArticles.length), label: 'Articles published' },
  { value: '3', label: 'Languages · AR, MS, EN' },
] as const;

interface AboutSectionProps {
  number: string;
  label: string;
}

export function AboutSection({ number, label }: AboutSectionProps) {
  return (
    <SnapSection id="about" number={number} label={label}>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <Reveal className="flex flex-col gap-6">
          <h2 className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            Automations that do the work.
          </h2>
          <div className="flex flex-col gap-4 text-base leading-relaxed text-muted-foreground">
            <p>
              I build and ship business automations that run in production. My
              own store takes payments, delivers digital products, issues
              invoices, and handles refunds with no manual steps, on Cloudflare
              Workers, Make.com, Notion, and Google Workspace. For a Malaysian
              travel agency, I built a paid booking automation that checks
              seats, records each sale, and reminds the team what is still
              pending.
            </p>
            <p>
              The AI side of my work is Arabic and English: an Arabic–English
              RAG benchmark that measures retrieval instead of claiming it, and
              an LLM translation tool that checks every number and glossary term
              in code before a human approves the draft. Before this, I spent 2+
              years in bilingual Arabic–English technical support for customers
              across MENA and EMEA.
            </p>
          </div>
          <Link
            to="/about/background"
            className="group inline-flex w-fit items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            More about me: education & certifications
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </Reveal>

        <Reveal
          delay={0.1}
          className="grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-border bg-border lg:grid-cols-1"
        >
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col gap-1 bg-card p-4 sm:p-6"
            >
              <span className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                {stat.value}
              </span>
              <span className="text-xs text-muted-foreground sm:text-sm">
                {stat.label}
              </span>
            </div>
          ))}
        </Reveal>
      </div>
    </SnapSection>
  );
}
