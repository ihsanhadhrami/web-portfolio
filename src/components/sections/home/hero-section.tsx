import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from 'framer-motion';
import { Link } from 'react-router-dom';
import { SITE } from '@/constants/site';
import {
  HERO_CAPABILITIES as CAPABILITIES,
  HERO_TOOLS as TOOLS,
} from '@/data/home';
import { BrandIcon } from '@/components/ui/brand-icon';
import { Container } from '@/components/ui/container';
import { EASE_OUT } from '@/lib/motion';
import { CmButton } from './cm-button';

const rise: Variants = {
  hidden: { opacity: 0.15, y: 22 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: i * 0.12, ease: EASE_OUT },
  }),
};

interface HeroSectionProps {
  /** False while the intro loader is up; the entrance waits for it. */
  ready: boolean;
  onNavigate: (id: string) => void;
}

export function HeroSection({ ready, onNavigate }: HeroSectionProps) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const backdropY = useTransform(scrollY, [0, 900], [0, 220]);
  const state = reduce || ready ? 'visible' : 'hidden';

  return (
    <section
      id="hero"
      className="dark relative isolate flex min-h-svh flex-col overflow-hidden text-white"
    >
      <motion.div
        aria-hidden="true"
        className="cm-aurora -z-10"
        style={reduce ? undefined : { y: backdropY }}
      />
      {/* Keeps the copy side legible over the brightest part of the field. */}
      <div aria-hidden="true" className="cm-scrim -z-10" />

      <Container className="flex flex-1 flex-col justify-center pt-28 pb-12">
        <div className="relative grid items-center gap-10 lg:grid-cols-[1.25fr_1fr]">
          <div className="flex max-w-2xl flex-col">
            <motion.p
              variants={rise}
              custom={0}
              initial={reduce ? false : 'hidden'}
              animate={state}
              className="inline-flex w-fit items-center rounded-full border border-white/25 bg-white/10 p-0.5 text-xs backdrop-blur"
            >
              <span className="rounded-full bg-(--cm-indigo) px-2.5 py-1 font-medium">
                Available
              </span>
              <span className="px-2.5 py-1">{SITE.role}</span>
            </motion.p>

            <motion.h1
              variants={rise}
              custom={1}
              initial={reduce ? false : 'hidden'}
              animate={state}
              className="mt-5 font-display text-[clamp(2.5rem,1.4rem+4.2vw,4.75rem)] leading-[1.04] font-normal tracking-[-0.025em] text-balance"
            >
              Business automations that run on their own
            </motion.h1>

            <motion.p
              variants={rise}
              custom={2}
              initial={reduce ? false : 'hidden'}
              animate={state}
              className="mt-6 max-w-xl text-sm leading-relaxed text-pretty text-white/85 sm:text-base"
            >
              {SITE.focus}
            </motion.p>

            <motion.div
              variants={rise}
              custom={3}
              initial={reduce ? false : 'hidden'}
              animate={state}
              className="mt-8 flex flex-wrap gap-3"
            >
              <CmButton onClick={() => onNavigate('work')}>
                View my work
              </CmButton>
              <CmButton asChild variant="outline">
                <Link to="/contact">Let&apos;s talk</Link>
              </CmButton>
            </motion.div>
          </div>

          <CapabilityPanel ready={reduce || ready} />
        </div>
      </Container>

      <ToolStrip />
    </section>
  );
}

function CapabilityPanel({ ready }: { ready: boolean | null }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!ready) return;
    const timer = window.setInterval(
      () => setIndex((i) => (i + 1) % CAPABILITIES.length),
      2600,
    );
    return () => window.clearInterval(timer);
  }, [ready]);

  return (
    <div aria-hidden="true" className="hidden justify-self-end lg:block">
      <div className="relative flex h-16 w-72 items-center justify-center overflow-hidden border border-white/25 bg-white/[0.06] backdrop-blur-md">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={CAPABILITIES[index]}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="text-lg font-light tracking-tight"
          >
            {CAPABILITIES[index]}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}

function ToolStrip() {
  const row = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-14 pr-14"
    >
      {TOOLS.map((tool) => (
        <li
          key={tool.slug}
          className="flex items-center gap-2.5 text-base font-medium whitespace-nowrap text-white/80"
        >
          <BrandIcon slug={tool.slug} className="size-5" />
          {tool.name}
        </li>
      ))}
    </ul>
  );

  return (
    <div className="relative border-t border-white/10 py-7">
      <p className="sr-only">Tools my shipped work runs on:</p>
      <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="cm-marquee flex w-max">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </div>
  );
}
