import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SITE } from '@/constants/site';
import { EASE_OUT } from '@/lib/motion';

const BARS = 10;
/** How long the bars take to fill before the overlay lifts, in ms. */
export const LOADER_MS = 1400;

interface PageLoaderProps {
  visible: boolean;
  onDone: () => void;
}

/**
 * Brief branded intro on the first homepage visit of a session: the name,
 * a dotted leader, and a bar that fills stripe by stripe. Decorative, so
 * hidden from assistive tech; the page renders underneath the whole time.
 */
export function PageLoader({ visible, onDone }: PageLoaderProps) {
  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(onDone, LOADER_MS);
    return () => window.clearTimeout(timer);
  }, [visible, onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-background"
        >
          <div className="flex items-center gap-4 text-foreground">
            <span className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
              {SITE.name}
            </span>
            <span className="hidden font-display text-2xl tracking-[0.3em] text-foreground/70 sm:inline">
              .........
            </span>
            <span className="flex h-9 items-stretch gap-[2px] sm:h-10">
              {Array.from({ length: BARS }, (_, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, scaleY: 0.4 }}
                  animate={{ opacity: 1, scaleY: 1 }}
                  transition={{
                    delay: 0.08 + i * ((LOADER_MS / 1000 - 0.4) / BARS),
                    duration: 0.25,
                  }}
                  className="w-1.5 origin-bottom"
                  style={{
                    background: `linear-gradient(180deg, oklch(${0.84 - i * 0.015} 0.13 ${285 - i * 3.5}), oklch(${0.62 - i * 0.015} 0.17 ${285 - i * 3.5}))`,
                  }}
                />
              ))}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
