import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { articlesByDate, formatArticleDate } from '@/data/articles';
import type { Article } from '@/types';
import { Container } from '@/components/ui/container';
import { ScrollFade } from '@/components/animations/scroll-fade';
import { cn } from '@/lib/utils';

/** Two articles, then a brighter card that leads to the full index. */
const preview = articlesByDate.slice(0, 2);

/**
 * The writing preview on deep navy. Cards slide in from the left one after
 * another as the row scrolls into view, the last and brightest one landing
 * last.
 */
export function WritingSection() {
  const rowRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start 95%', 'start 40%'],
  });
  const count = preview.length + 1;

  return (
    <section
      id="writing"
      className="relative overflow-hidden bg-background py-24 text-foreground sm:py-32"
    >
      <Container>
        <ScrollFade className="grid items-end gap-6 lg:grid-cols-2">
          <h2 className="font-display text-4xl font-normal tracking-[-0.02em] text-balance sm:text-5xl">
            Writing on automation and Arabic AI
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-pretty text-foreground/75 lg:justify-self-end lg:text-right">
            How the systems behind this work actually function, explained for
            people who use them rather than build them.
          </p>
        </ScrollFade>
      </Container>

      <div
        ref={rowRef}
        className="mt-14 grid grid-cols-1 gap-2 px-2 sm:grid-cols-3 lg:mt-20"
      >
        {preview.map((article, i) => (
          <SlideCard
            key={article.slug}
            index={i}
            count={count}
            progress={scrollYProgress}
          >
            <ArticleTile article={article} />
          </SlideCard>
        ))}
        <SlideCard
          index={preview.length}
          count={count}
          progress={scrollYProgress}
        >
          <Link
            to="/articles"
            className="group relative isolate flex h-full min-h-72 flex-col justify-between overflow-hidden p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
          >
            <span aria-hidden="true" className="home-wave -z-10" />
            <span className="max-w-xs text-sm leading-relaxed text-foreground/90">
              Every article, on automation engineering and on how machines learn
              to read Arabic.
            </span>
            <span className="flex items-end justify-between gap-4 font-display text-3xl leading-tight font-normal tracking-tight sm:text-4xl">
              All articles
              <ArrowUpRight className="size-7 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </span>
          </Link>
        </SlideCard>
      </div>
    </section>
  );
}

interface SlideCardProps {
  index: number;
  count: number;
  progress: MotionValue<number>;
  children: React.ReactNode;
}

function SlideCard({ index, count, progress, children }: SlideCardProps) {
  const reduce = useReducedMotion();
  const start = (index / count) * 0.6;
  const x = useTransform(
    progress,
    [start, start + 0.4],
    [`-${60 + index * 40}%`, '0%'],
  );
  const opacity = useTransform(progress, [start, start + 0.3], [0, 1]);

  return (
    <motion.div
      style={reduce ? undefined : { x, opacity }}
      className="relative z-[1]"
    >
      {children}
    </motion.div>
  );
}

function ArticleTile({ article }: { article: Article }) {
  const body = (
    <>
      <span className="max-w-sm text-sm leading-relaxed text-foreground/80">
        {article.excerpt}
      </span>
      <span className="flex flex-col gap-2">
        <span className="font-mono text-[11px] tracking-wider text-foreground/60 uppercase">
          {article.track} · {formatArticleDate(article.date)}
        </span>
        <span className="font-display text-2xl leading-tight font-normal tracking-tight sm:text-3xl">
          {article.title}
        </span>
      </span>
    </>
  );
  const tile =
    'flex h-full min-h-72 flex-col justify-between gap-8 border border-foreground/10 bg-gradient-to-b from-card to-secondary p-6';

  if (article.draft) {
    return <div className={cn(tile, 'opacity-70')}>{body}</div>;
  }
  return (
    <Link
      to={`/articles/${article.slug}`}
      className={cn(
        tile,
        'transition-colors hover:border-foreground/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground',
      )}
    >
      {body}
    </Link>
  );
}
