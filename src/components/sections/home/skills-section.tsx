import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { skillGroups } from '@/data/skills';
import type { SkillGroup } from '@/types';
import { BrandIcon } from '@/components/ui/brand-icon';
import { Container } from '@/components/ui/container';
import { ScrollFade } from '@/components/animations/scroll-fade';
import { HomeButton } from './home-button';
import { DrawnPath } from './drawn-path';

/** Vertical offsets (lg+) that stagger the cards into a loose diagram. */
const OFFSETS = ['lg:mt-0', 'lg:mt-28', 'lg:mt-6', 'lg:mt-36'];

/**
 * The stack as a wiring diagram: staggered cards joined by one curve that
 * draws itself as the section scrolls by, each card lighting up as the
 * line reaches it. Below lg the cards simply stack.
 */
export function SkillsSection() {
  const diagramRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: diagramRef,
    offset: ['start 85%', 'end 55%'],
  });

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-card py-24 text-foreground sm:py-32"
    >
      <Container>
        <ScrollFade className="mx-auto flex max-w-2xl flex-col items-center gap-5 text-center">
          <h2 className="font-display text-4xl font-normal tracking-[-0.02em] text-balance sm:text-5xl">
            Built on tools that ship
          </h2>
          <p className="text-sm leading-relaxed text-pretty text-muted-foreground sm:text-base">
            The stack behind the projects above: automation platforms for the
            business work, Python for data and AI, and the language work that
            makes Arabic a first-class input.
          </p>
          <HomeButton asChild variant="ink" className="py-1.5 text-xs">
            <Link to="/projects">See it in the projects</Link>
          </HomeButton>
        </ScrollFade>

        <div ref={diagramRef} className="relative mt-16 lg:mt-24">
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden size-full lg:block"
            viewBox="0 0 1000 520"
            preserveAspectRatio="none"
            fill="none"
          >
            <DrawnPath
              progress={scrollYProgress}
              d="M110 200 C110 330 200 360 290 300 S 360 160 430 220 C 520 300 470 420 600 380 S 700 150 760 200 C 840 260 820 420 890 440"
            />
          </svg>

          <div className="relative grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {skillGroups.map((group, i) => (
              <SkillCard
                key={group.category}
                group={group}
                index={i}
                count={skillGroups.length}
                progress={scrollYProgress}
                className={OFFSETS[i % OFFSETS.length]}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

interface SkillCardProps {
  group: SkillGroup;
  index: number;
  count: number;
  progress: MotionValue<number>;
  className?: string;
}

function SkillCard({
  group,
  index,
  count,
  progress,
  className,
}: SkillCardProps) {
  const reduce = useReducedMotion();
  const at = (index / count) * 0.85;
  const opacity = useTransform(progress, [at, at + 0.18], [0.35, 1]);
  const scale = useTransform(progress, [at, at + 0.18], [0.94, 1]);

  return (
    <motion.article
      style={reduce ? undefined : { opacity, scale }}
      className={`flex min-h-60 flex-col gap-4 border border-primary/20 bg-primary/10 p-6 ${className ?? ''}`}
    >
      <h3 className="font-display text-2xl leading-tight font-normal tracking-tight">
        {group.category}
      </h3>
      <ul className="flex flex-col gap-1.5 text-sm text-foreground/85">
        {group.skills.map((skill) => (
          <li key={skill.name} className="flex items-center gap-2">
            {skill.brand ? (
              <BrandIcon slug={skill.brand} className="size-3.5 shrink-0" />
            ) : (
              <span
                aria-hidden="true"
                className="size-3.5 shrink-0 text-center leading-none"
              >
                ·
              </span>
            )}
            {skill.name}
          </li>
        ))}
      </ul>
    </motion.article>
  );
}
