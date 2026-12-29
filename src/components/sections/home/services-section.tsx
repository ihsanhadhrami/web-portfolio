import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { services } from '@/data/services';
import type { Service } from '@/types';
import { Container } from '@/components/ui/container';
import { ScrollFade } from '@/components/animations/scroll-fade';
import { HomeButton } from './home-button';

/**
 * The services on a full-bleed gradient. The columns arrive one after
 * another as the reader scrolls, each pill drawing a line out toward the
 * next column, so the four read as one connected offer.
 */
export function ServicesSection() {
  const gridRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ['start 90%', 'start 25%'],
  });

  return (
    <section
      id="services"
      className="relative isolate overflow-hidden py-24 text-foreground sm:py-32"
    >
      <div aria-hidden="true" className="home-wave -z-10" />

      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-[1.3fr_1fr]">
          <ScrollFade className="flex flex-col gap-6">
            <h2 className="font-display text-4xl font-normal tracking-[-0.02em] text-balance sm:text-5xl lg:text-6xl">
              An automation for every repeated task
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-pretty text-foreground/85 sm:text-base">
              From payments and bookings to AI that reads Arabic as people write
              it: each service is backed by a project you can inspect on the
              projects page.
            </p>
          </ScrollFade>
          <ScrollFade className="hidden justify-self-end lg:block" from={0}>
            <p
              aria-hidden="true"
              className="font-display text-7xl font-medium tracking-[-0.04em] text-foreground/90"
            >
              IH
            </p>
          </ScrollFade>
        </div>

        <div
          ref={gridRef}
          className="mt-20 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:mt-28 lg:grid-cols-4 lg:gap-8"
        >
          {services.map((service, i) => (
            <ServiceColumn
              key={service.id}
              service={service}
              index={i}
              count={services.length}
              progress={scrollYProgress}
            />
          ))}
        </div>

        <ScrollFade className="mt-14">
          <HomeButton asChild variant="outline">
            <Link to="/services">How I work with clients</Link>
          </HomeButton>
        </ScrollFade>
      </Container>
    </section>
  );
}

interface ServiceColumnProps {
  service: Service;
  index: number;
  count: number;
  progress: MotionValue<number>;
}

function ServiceColumn({
  service,
  index,
  count,
  progress,
}: ServiceColumnProps) {
  const reduce = useReducedMotion();
  const step = 1 / count;
  const start = index * step;
  const opacity = useTransform(progress, [start, start + step * 0.6], [0.2, 1]);
  const y = useTransform(progress, [start, start + step * 0.6], [24, 0]);
  const line = useTransform(
    progress,
    [start + step * 0.3, start + step],
    [0, 1],
  );
  const last = index === count - 1;

  return (
    <motion.article
      style={reduce ? undefined : { opacity, y }}
      className="flex flex-col gap-4"
    >
      <div className="flex items-center gap-3">
        <span className="rounded-full border border-foreground/80 px-3 py-0.5 text-xs">
          {service.tag}
        </span>
        {!last && (
          <motion.span
            aria-hidden="true"
            className="hidden h-px flex-1 origin-left bg-foreground/70 lg:block"
            style={reduce ? undefined : { scaleX: line }}
          />
        )}
      </div>
      <h3 className="font-display text-2xl leading-tight font-normal tracking-tight">
        {service.title}
      </h3>
      <p className="text-sm leading-relaxed text-pretty text-foreground/85">
        {service.description}
      </p>
    </motion.article>
  );
}
