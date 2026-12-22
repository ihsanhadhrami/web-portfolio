import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { certificates } from '@/data/background';
import type { Certificate } from '@/types';
import { Container } from '@/components/ui/container';
import { ScrollFade } from '@/components/animations/scroll-fade';

/** The newest few; the full list lives on /about/background. */
const recent = certificates.slice(0, 5);

/**
 * Certificates as a row of gradient cards that fly in from the right one
 * by one and settle into place as the section scrolls up.
 */
export function CertificatesSection() {
  const rowRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start 100%', 'start 35%'],
  });

  return (
    <section
      aria-labelledby="certificates-heading"
      className="relative overflow-hidden bg-card py-24 text-foreground sm:py-32"
    >
      <Container>
        <ScrollFade className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="certificates-heading"
            className="font-display text-4xl leading-tight font-normal tracking-[-0.02em] sm:text-5xl"
          >
            Certifications
            <br />& training
          </h2>
          <Link
            to="/about/background"
            className="group inline-flex w-fit items-center gap-2 text-sm font-medium underline-offset-4 hover:underline"
          >
            All certificates
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </ScrollFade>

        <div
          ref={rowRef}
          // Scrolls sideways on small screens, so it must take focus for
          // keyboard users to reach the cards past the edge.
          role="region"
          aria-label="Recent certificates"
          tabIndex={0}
          className="-mx-5 mt-14 flex gap-3 overflow-x-auto px-5 pb-4 sm:mx-0 sm:px-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary lg:overflow-visible"
        >
          {recent.map((cert, i) => (
            <CertCard
              key={cert.title}
              cert={cert}
              index={i}
              count={recent.length}
              progress={scrollYProgress}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

interface CertCardProps {
  cert: Certificate;
  index: number;
  count: number;
  progress: MotionValue<number>;
}

function CertCard({ cert, index, count, progress }: CertCardProps) {
  const reduce = useReducedMotion();
  const start = (index / count) * 0.55;
  const x = useTransform(progress, [start, start + 0.45], ['70vw', '0vw']);
  const rotate = useTransform(progress, [start, start + 0.45], [8, 0]);

  return (
    <motion.article
      style={reduce ? undefined : { x, rotate }}
      className="home-card flex border border-border aspect-[3/4] w-52 shrink-0 flex-col rounded-xl p-4 text-foreground shadow-[0_18px_40px_-18px_var(--home-card-shadow)] sm:w-56"
    >
      <div className="flex items-center justify-between text-xs">
        <span>{cert.date.slice(0, 4)}</span>
        <span className="rounded-full border border-foreground/80 px-2 py-0.5">
          Certified
        </span>
      </div>
      {cert.image && (
        <div className="mt-4 mb-3 overflow-hidden rounded-lg border border-border bg-background shadow-sm">
          <img
            src={cert.image}
            alt=""
            loading="lazy"
            decoding="async"
            className="aspect-[7/5] w-full object-contain p-1.5"
          />
        </div>
      )}
      <div className="mt-auto">
        <p className="font-display text-sm text-foreground/85">{cert.issuer}</p>
        <h3 className="mt-1 font-display text-xl leading-snug font-normal tracking-tight">
          {cert.title}
        </h3>
      </div>
    </motion.article>
  );
}
