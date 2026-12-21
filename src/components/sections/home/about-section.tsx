import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ABOUT_STATS as STATS } from '@/data/home';
import { Container } from '@/components/ui/container';
import { EASE_OUT } from '@/lib/motion';
import { cn } from '@/lib/utils';

/** Where each stat sits on the ring, in degrees clockwise from 3 o'clock. */
const ANGLES = [-55, 0, 55, 125, 180, 235];

const HEADING = 'Automations that do the work.';

function MoreLink({ className }: { className?: string }) {
  return (
    <Link
      to="/about/background"
      className={cn(
        'group inline-flex w-fit items-center gap-2 text-sm font-medium text-foreground underline-offset-4 hover:underline',
        className,
      )}
    >
      More about me: education & certifications
      <ArrowRight
        className="size-4 transition-transform group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </Link>
  );
}

export function AboutSection() {
  const reduce = useReducedMotion();

  return (
    <section id="about" className="relative bg-background text-foreground">
      {!reduce && <PinnedRing />}
      <StaticStats className={reduce ? undefined : 'lg:hidden'} />
    </section>
  );
}

/**
 * Desktop: the section pins for several screens while the ring draws, a
 * marker travels to each stat in turn, and the statement beside it
 * changes to match.
 */
function PinnedRing() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const next = Math.min(STATS.length - 1, Math.floor(v * STATS.length));
    setActive((prev) => (prev === next ? prev : next));
  });

  const ring = useTransform(scrollYProgress, [0, 0.12], [0, 1]);
  const turn = useTransform(scrollYProgress, [0, 1], [-8, 8]);
  const stat = STATS[active] ?? STATS[0];
  if (!stat) return null;

  return (
    <div ref={trackRef} className="hidden h-[460vh] lg:block">
      <div className="sticky top-0 flex h-svh items-center overflow-hidden">
        <Container className="grid grid-cols-[0.8fr_1.2fr] items-center gap-12">
          <div className="flex flex-col gap-8">
            <h2 className="font-mono text-xs tracking-[0.2em] text-foreground/60 uppercase">
              {HEADING}
            </h2>
            <div className="min-h-56">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={stat.title}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18 }}
                  transition={{ duration: 0.45, ease: EASE_OUT }}
                >
                  <h3 className="font-display text-4xl leading-tight font-normal tracking-[-0.02em] xl:text-5xl">
                    {stat.title}
                  </h3>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-foreground/75 sm:text-base">
                    {stat.body}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
            <p className="font-mono text-xs text-foreground/50">
              {String(active + 1).padStart(2, '0')} /{' '}
              {String(STATS.length).padStart(2, '0')}
            </p>
            <MoreLink />
          </div>

          <div className="relative mx-auto aspect-square w-[min(56vh,26rem)]">
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              className="absolute inset-0 size-full -rotate-90"
              style={{ rotate: turn }}
            >
              <circle
                cx="50"
                cy="50"
                r="48"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.08"
                strokeWidth="0.3"
              />
              <motion.circle
                cx="50"
                cy="50"
                r="48"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.6"
                strokeWidth="0.3"
                style={{ pathLength: ring }}
              />
            </motion.svg>

            {/* Marker that travels around the ring to the current stat. */}
            <motion.div
              aria-hidden="true"
              className="absolute inset-0"
              animate={{ rotate: ANGLES[active] }}
              transition={{ type: 'spring', stiffness: 60, damping: 16 }}
            >
              <span className="absolute top-1/2 left-[98%] size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_24px_6px_var(--home-glow)]" />
            </motion.div>

            <ul>
              {STATS.map((item, i) => {
                const rad = ((ANGLES[i] ?? 0) * Math.PI) / 180;
                const left = 50 + 56 * Math.cos(rad);
                const top = 50 + 56 * Math.sin(rad);
                const onLeft = Math.cos(rad) < -0.1;
                return (
                  <li
                    key={item.label}
                    className={cn(
                      'absolute w-36 -translate-y-1/2 transition-colors duration-500',
                      onLeft ? '-translate-x-full text-right' : '',
                      i === active ? 'text-foreground' : 'text-foreground/35',
                    )}
                    style={{ left: `${left}%`, top: `${top}%` }}
                  >
                    <span className="block font-display text-2xl tracking-tight">
                      {item.value}
                    </span>
                    <span className="block text-xs leading-snug">
                      {item.label}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </Container>
      </div>
    </div>
  );
}

function StaticStats({ className }: { className?: string }) {
  return (
    <Container className={cn('py-24 sm:py-32', className)}>
      <h2 className="font-display text-4xl font-normal tracking-[-0.02em] text-balance sm:text-5xl">
        {HEADING}
      </h2>
      <ul className="mt-12 grid grid-cols-1 gap-px overflow-hidden border border-foreground/10 bg-foreground/10 sm:grid-cols-2 lg:grid-cols-3">
        {STATS.map((item) => (
          <li
            key={item.label}
            className="flex flex-col gap-2 bg-background p-6"
          >
            <span className="font-display text-3xl tracking-tight">
              {item.value}
            </span>
            <span className="text-xs text-foreground/60">{item.label}</span>
            <p className="mt-2 text-sm leading-relaxed text-foreground/80">
              {item.body}
            </p>
          </li>
        ))}
      </ul>
      <MoreLink className="mt-10" />
    </Container>
  );
}
