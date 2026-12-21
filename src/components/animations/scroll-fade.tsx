import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type UseScrollOptions,
} from 'framer-motion';

interface ScrollFadeProps {
  children: React.ReactNode;
  className?: string;
  /** Opacity before the element starts entering. */
  from?: number;
  /** Rise distance in px. */
  y?: number;
  /** Scroll window the fade runs across, in framer-motion offset syntax. */
  offset?: UseScrollOptions['offset'];
}

/**
 * Scroll-linked entrance: the element brightens from faint to full and
 * rises as it crosses the lower part of the viewport, and reverses on the
 * way back up. Unlike `Reveal` it is tied to scroll position rather than
 * fired once. With reduced motion on, it renders in its final state.
 */
export function ScrollFade({
  children,
  className,
  from = 0.15,
  y = 28,
  offset = ['start 95%', 'start 60%'],
}: ScrollFadeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset });
  const opacity = useTransform(scrollYProgress, [0, 1], [from, 1]);
  const translate = useTransform(scrollYProgress, [0, 1], [y, 0]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={reduce ? undefined : { opacity, y: translate }}
    >
      {children}
    </motion.div>
  );
}
