import { useEffect, useRef, useState } from 'react';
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

/** Scroll progress at which card `k` of `count` lights up. */
const cardAt = (k: number, count: number) => (k / count) * 0.85;

interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
}

/** How far below the cards the connectors run, and their corner radius. */
const DROP = 32;
const RADIUS = 14;

/** Where a connector meets a card's left side: near the top, by its title. */
const entryY = (box: Box) => box.top + Math.min(box.height / 2, 72);

/**
 * A right-angled connector with rounded corners that stays outside both
 * cards: down from the bottom of `from`, along beneath it, up (or down)
 * through the gap, and into the left side of `to`.
 */
function connectorPath(from: Box, to: Box): string {
  const startX = from.left + from.width / 2;
  const startY = from.top + from.height;
  const lowY = Math.max(startY, to.top + to.height) + DROP;
  const gapX = (from.left + from.width + to.left) / 2;
  const endY = entryY(to);
  const r = Math.max(0, Math.min(RADIUS, to.left - gapX, (lowY - endY) / 2));

  return [
    `M ${startX} ${startY}`,
    `V ${lowY - r}`,
    `Q ${startX} ${lowY} ${startX + r} ${lowY}`,
    `H ${gapX - r}`,
    `Q ${gapX} ${lowY} ${gapX} ${lowY - r}`,
    `V ${endY + r}`,
    `Q ${gapX} ${endY} ${gapX + r} ${endY}`,
    `H ${to.left}`,
  ].join(' ');
}

/**
 * The stack as a wiring diagram: staggered cards joined by connectors that
 * run outside the cards and draw themselves one after another as the
 * section scrolls by, each card lighting up as its line arrives. The
 * connectors are measured from the cards' real positions, so they follow
 * any change in card size. Below lg the cards simply stack.
 */
export function SkillsSection() {
  const diagramRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [boxes, setBoxes] = useState<Box[]>([]);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const { scrollYProgress } = useScroll({
    target: diagramRef,
    offset: ['start 85%', 'end 55%'],
  });

  // offset* rather than getBoundingClientRect: it ignores the cards' scale
  // animation, so the connectors stay attached while the cards grow in.
  useEffect(() => {
    const diagram = diagramRef.current;
    if (!diagram) return;
    const measure = () => {
      setSize({ width: diagram.offsetWidth, height: diagram.offsetHeight });
      setBoxes(
        cardRefs.current.map((card) => ({
          left: card?.offsetLeft ?? 0,
          top: card?.offsetTop ?? 0,
          width: card?.offsetWidth ?? 0,
          height: card?.offsetHeight ?? 0,
        })),
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(diagram);
    return () => observer.disconnect();
  }, []);

  const count = skillGroups.length;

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

        <div ref={diagramRef} className="relative mt-16 lg:mt-24 lg:pb-12">
          {size.width > 0 && (
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hidden overflow-visible lg:block"
              width={size.width}
              height={size.height}
              viewBox={`0 0 ${size.width} ${size.height}`}
              fill="none"
            >
              {boxes.slice(0, -1).map((from, i) => {
                const to = boxes[i + 1];
                if (!to) return null;
                return (
                  <Connector
                    key={i}
                    d={connectorPath(from, to)}
                    end={{
                      x: to.left,
                      y: entryY(to),
                    }}
                    progress={scrollYProgress}
                    start={cardAt(i, count) + 0.05}
                    finish={cardAt(i + 1, count)}
                  />
                );
              })}
            </svg>
          )}

          <div className="relative grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {skillGroups.map((group, i) => (
              <SkillCard
                key={group.category}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                group={group}
                at={cardAt(i, count)}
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

interface ConnectorProps {
  d: string;
  /** Where the line meets the next card; a dot lands there at the end. */
  end: { x: number; y: number };
  progress: MotionValue<number>;
  /** Scroll window this connector draws across. */
  start: number;
  finish: number;
}

function Connector({ d, end, progress, start, finish }: ConnectorProps) {
  const reduce = useReducedMotion();
  const drawn = useTransform(progress, [start, finish], [0, 1]);
  const dot = useTransform(progress, [finish - 0.02, finish], [0, 1]);

  return (
    <>
      <DrawnPath d={d} progress={drawn} strokeOpacity={0.6} />
      <motion.circle
        cx={end.x}
        cy={end.y}
        r={3.5}
        fill="var(--color-primary)"
        style={reduce ? undefined : { opacity: dot }}
      />
    </>
  );
}

interface SkillCardProps {
  ref?: React.Ref<HTMLElement>;
  group: SkillGroup;
  /** Scroll progress at which this card lights up. */
  at: number;
  progress: MotionValue<number>;
  className?: string;
}

function SkillCard({ ref, group, at, progress, className }: SkillCardProps) {
  const reduce = useReducedMotion();
  const opacity = useTransform(progress, [at, at + 0.18], [0.35, 1]);
  const scale = useTransform(progress, [at, at + 0.18], [0.94, 1]);

  return (
    <motion.article
      ref={ref}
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
