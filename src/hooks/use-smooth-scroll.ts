import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import Lenis from 'lenis';

/**
 * Inertial wheel scrolling for the homepage, the eased glide its
 * scroll-linked sections are paced around. It scrolls the window itself,
 * so framer-motion's `useScroll` keeps reading real positions. Skipped
 * under reduced motion, and touch keeps native scrolling.
 */
export function useSmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const lenis = new Lenis({ autoRaf: true, lerp: 0.09 });
    lenisRef.current = lenis;
    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduce]);

  return lenisRef;
}
