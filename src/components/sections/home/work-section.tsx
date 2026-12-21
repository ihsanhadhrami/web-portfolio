import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { projects } from '@/data/projects';
import type { Project, ProjectOutcome } from '@/types';
import { Container } from '@/components/ui/container';
import { ScrollFade } from '@/components/animations/scroll-fade';
import { EASE_OUT } from '@/lib/motion';
import { cn } from '@/lib/utils';
import { HomeButton } from './home-button';
import { DrawnPath } from './drawn-path';

type FeaturedProject = Project & { readonly outcome: ProjectOutcome };

/** Projects opt in by carrying an `outcome`; order follows projects.ts. */
const featured = projects.filter((p): p is FeaturedProject => !!p.outcome);

/**
 * Selected work as tabs: the list of systems on one side, what the chosen
 * one solves and how it runs on the other. Follows the WAI-ARIA tabs
 * pattern with automatic activation and a roving tabindex. The list is
 * vertical from lg up and a horizontal pill row below it, so both arrow
 * axes move between tabs.
 */
export function WorkSection() {
  const [index, setIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const tabId = (i: number) => `${baseId}-tab-${i}`;
  const panelId = `${baseId}-panel`;

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 80%', 'end 40%'],
  });
  const topLine = useTransform(scrollYProgress, [0, 0.35], [0, 1]);
  const bottomLine = useTransform(scrollYProgress, [0.45, 0.9], [0, 1]);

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
    <section
      id="work"
      ref={sectionRef}
      className="relative overflow-hidden bg-card py-24 text-foreground sm:py-32"
    >
      <Container className="relative">
        <ScrollFade className="flex flex-col items-start gap-5">
          <h2 className="font-display text-4xl font-normal tracking-[-0.02em] text-balance sm:text-5xl">
            Systems that run on their own
          </h2>
          <HomeButton asChild variant="ink" className="py-1.5 text-xs">
            <Link to="/projects">See all projects</Link>
          </HomeButton>
        </ScrollFade>

        {/* Dashed connectors that draw in with scroll, as in a wiring diagram. */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute top-6 right-8 hidden h-40 w-[42%] lg:block"
          viewBox="0 0 400 160"
          fill="none"
        >
          <DrawnPath
            dashed
            d="M398 0 V60 Q398 80 378 80 H40 Q20 80 20 100 V160"
            progress={topLine}
          />
        </svg>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:mt-24 lg:grid-cols-[18rem_1fr] lg:gap-16">
          <div
            role="tablist"
            aria-label="Selected projects"
            onKeyDown={onKeyDown}
            className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:mx-0 lg:flex-col lg:items-end lg:gap-1 lg:self-start lg:overflow-visible lg:border-r lg:border-foreground/15 lg:px-0 lg:py-4 lg:pr-6"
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
                    'relative shrink-0 rounded-full border px-4 py-2 text-sm transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                    'lg:rounded-none lg:border-0 lg:px-0 lg:py-2 lg:text-right',
                    selected
                      ? 'border-foreground bg-foreground text-background lg:bg-transparent lg:text-[1.75rem] lg:leading-tight lg:text-foreground'
                      : 'border-foreground/20 text-muted-foreground hover:text-foreground lg:text-lg',
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId={`${baseId}-indicator`}
                      aria-hidden="true"
                      transition={{ duration: 0.35, ease: EASE_OUT }}
                      className="absolute inset-y-1 -right-[1.6rem] hidden w-0.5 bg-foreground lg:block"
                    />
                  )}
                  <span className="whitespace-nowrap">{item.title}</span>
                </button>
              );
            })}
          </div>

          <div
            id={panelId}
            role="tabpanel"
            aria-labelledby={tabId(index)}
            tabIndex={0}
            className="min-h-[24rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.3, ease: EASE_OUT }}
                className="flex max-w-2xl flex-col gap-5"
              >
                <div>
                  <p className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
                    {project.category} · {project.role}
                    {project.status && ` · ${project.status}`}
                  </p>
                  <h3 className="mt-2 font-display text-3xl font-normal tracking-tight">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-pretty text-muted-foreground sm:text-base">
                    {project.outcome.problem}
                  </p>
                </div>

                <div className="flex w-fit max-w-xl items-stretch bg-background shadow-[0_10px_30px_-12px_var(--home-raise-shadow)]">
                  <span className="flex items-center border-r border-foreground/10 px-4 text-xs text-muted-foreground">
                    Result
                  </span>
                  <p className="px-4 py-3 text-base leading-snug font-medium text-pretty">
                    {project.outcome.result}
                  </p>
                </div>

                <ol
                  aria-label="How it runs"
                  className="flex flex-wrap items-center gap-2 font-mono text-xs"
                >
                  {project.outcome.flow.map((step, i) => (
                    <li key={step} className="flex items-center gap-2">
                      {i > 0 && (
                        <ArrowRight
                          aria-hidden="true"
                          className="size-3.5 text-muted-foreground"
                        />
                      )}
                      <span className="border border-foreground/15 bg-background/60 px-2 py-1">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>

                <div className="flex flex-wrap gap-2 pt-1">
                  <HomeButton asChild>
                    <Link to={`/projects/${project.slug}`}>
                      Read the case study
                      <ArrowRight />
                    </Link>
                  </HomeButton>
                  {project.liveUrl && (
                    <HomeButton asChild variant="outline">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Live site
                        <ExternalLink />
                      </a>
                    </HomeButton>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <svg
          aria-hidden="true"
          className="pointer-events-none mt-10 hidden h-24 w-[55%] lg:ml-[18rem] lg:block"
          viewBox="0 0 400 100"
          fill="none"
        >
          <DrawnPath
            dashed
            d="M2 0 V30 Q2 50 22 50 H360 Q380 50 380 70 V100"
            progress={bottomLine}
          />
        </svg>
      </Container>
    </section>
  );
}
