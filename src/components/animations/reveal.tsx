import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { fadeUp, viewportOnce } from '@/lib/motion';
import { cn } from '@/lib/utils';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Delay in seconds before the entrance begins. */
  delay?: number;
  variants?: Variants;
  /** Render element; defaults to a semantic `div`. */
  as?: 'div' | 'section' | 'li' | 'article' | 'header';
}

/**
 * Scroll-triggered entrance wrapper. With reduced motion on, content
 * renders in its final state at once: `MotionConfig reducedMotion="user"`
 * only drops transforms, so the opacity fade would otherwise still run and
 * leave below-the-fold text faint until it scrolls into view.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  variants = fadeUp,
  as = 'div',
}: RevealProps) {
  const MotionTag = motion[as];
  const reduceMotion = useReducedMotion();
  return (
    <MotionTag
      className={cn(className)}
      variants={variants}
      initial={reduceMotion ? 'visible' : 'hidden'}
      whileInView="visible"
      viewport={viewportOnce}
      transition={{ delay }}
    >
      {children}
    </MotionTag>
  );
}
