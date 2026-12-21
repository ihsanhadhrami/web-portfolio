import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react';
import { projects } from '@/data/projects';
import type { Project, ProjectOutcome } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ProjectStatus } from '@/components/cards/project-status';
import { Reveal } from '@/components/animations/reveal';
import { EASE_OUT } from '@/lib/motion';
import { cn } from '@/lib/utils';
import { SnapSection } from './snap-section';

type FeaturedProject = Project & { readonly outcome: ProjectOutcome };

/** Projects opt in by carrying an `outcome`; order follows projects.ts. */
const featured = projects.filter((p): p is FeaturedProject => !!p.outcome);

interface WorkSectionProps {
  number: string;
  label: string;
}

/**
 * Selected work as tabs: the list of systems on one side, what the chosen
 * one solves and how it runs on the other. Follows the WAI-ARIA tabs
 * pattern with automatic activation and a roving tabindex. The list is
 * vertical from lg up and a horizontal pill row below it, so both arrow
 * axes move between tabs.
 */
export function WorkSection({ number, label }: WorkSectionProps) {
  const [index, setIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const tabId = (i: number) => `${baseId}-tab-${i}`;
  const panelId = `${baseId}-panel`;

  const select = (next: number) => {
    const wrapped = (next + featured.length) % featured.length;
    setIndex(wrapped);
    const tab = tabRefs.current[wrapped];
    tab?.focus();
    tab?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const moves: Record<string, () => void> = {
      ArrowDown: () => select(index + 1),
      ArrowRight: () => select(index + 1),
      ArrowUp: () => select(index - 1),
      ArrowLeft: () => select(index - 1),
      Home: () => select(0),
      End: () => select(featured.length - 1),
    };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    move();
  };

  const project = featured[index];
  if (!project) return null;

  return (
    <SnapSection id="work" number={number} label={label}>
      <Reveal>
        <h2 className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">
          Systems that run on their own.
        </h2>
      </Reveal>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:mt-10 lg:grid-cols-[15rem_1fr] lg:gap-12">
        <div
          role="tablist"
          aria-label="Selected projects"
          onKeyDown={onKeyDown}
          className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:mx-0 lg:flex-col lg:gap-0 lg:self-start lg:overflow-visible lg:border-l lg:border-border lg:px-0 lg:pb-0"
        >
          {featured.map((item, i) => {
            const selected = i === index;
            return (
              <button
                key={item.slug}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                id={tabId(i)}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={panelId}
                tabIndex={selected ? 0 : -1}
                onClick={() => setIndex(i)}
                className={cn(
                  'relative shrink-0 rounded-full border px-4 py-2 text-left text-sm transition-colors',
                  'lg:rounded-none lg:border-0 lg:py-3 lg:pl-5 lg:text-base',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  selected
                    ? 'border-primary/30 bg-primary/10 font-medium text-foreground lg:bg-transparent'
                    : 'border-border text-muted-foreground hover:text-foreground',
                )}
              >
                {selected && (
                  <motion.span
                    layoutId={`${baseId}-indicator`}
                    aria-hidden="true"
                    transition={{ duration: 0.3, ease: EASE_OUT }}
                    className="absolute inset-y-2 -left-px hidden w-0.5 rounded-full bg-primary lg:block"
                  />
                )}
                <span className="whitespace-nowrap lg:whitespace-normal">
                  {item.title}
                </span>
              </button>
            );
          })}
        </div>

        <div
          id={panelId}
          role="tabpanel"
          aria-labelledby={tabId(index)}
          tabIndex={0}
          className="min-h-[26rem] rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: EASE_OUT }}
              className="flex flex-col gap-5"
            >
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="muted">{project.category}</Badge>
                  <ProjectStatus status={project.status} />
                  <span className="font-mono text-xs text-muted-foreground">
                    {project.role}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  {project.title}
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <OutcomeCard label="Problem" text={project.outcome.problem} />
                <OutcomeCard
                  label="Result"
                  text={project.outcome.result}
                  emphasis
                />
              </div>

              <ol
                aria-label="How it runs"
                className="flex flex-wrap items-center gap-x-2 gap-y-2 font-mono text-xs"
              >
                {project.outcome.flow.map((step, i) => (
                  <li key={step} className="flex items-center gap-2">
                    {i > 0 && (
                      <ArrowRight
                        aria-hidden="true"
                        className="size-3.5 text-muted-foreground"
                      />
                    )}
                    <span className="rounded-md border border-border bg-secondary/60 px-2 py-1 text-secondary-foreground">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>

              <div className="flex flex-wrap gap-2 pt-1">
                <Button asChild size="sm">
                  <Link to={`/projects/${project.slug}`}>
                    Case study
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                {project.liveUrl && (
                  <Button asChild size="sm" variant="outline">
                    <a href={project.liveUrl} target="_blank" rel="noreferrer">
                      Live site
                      <ExternalLink className="size-4" />
                    </a>
                  </Button>
                )}
                <Link
                  to="/projects"
                  className="ml-auto inline-flex items-center gap-1 self-center text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  All projects
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </SnapSection>
  );
}

function OutcomeCard({
  label,
  text,
  emphasis = false,
}: {
  label: string;
  text: string;
  emphasis?: boolean;
}) {
  return (
    <div
      className={cn(
        'rounded-xl border p-4',
        emphasis ? 'border-primary/25 bg-primary/5' : 'border-border bg-card',
      )}
    >
      <p
        className={cn(
          'font-mono text-[11px] uppercase tracking-widest',
          emphasis ? 'text-primary' : 'text-muted-foreground',
        )}
      >
        {label}
      </p>
      <p className="mt-2 text-pretty text-sm leading-relaxed text-foreground">
        {text}
      </p>
    </div>
  );
}
