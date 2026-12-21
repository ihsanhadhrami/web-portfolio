import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { HOME_SECTIONS, SITE } from '@/constants/site';
import { useScrollLock } from '@/hooks/use-scroll-lock';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { cn } from '@/lib/utils';
import { HomeButton } from './home-button';

/**
 * The wordmark already returns to the top, and Contact has its own
 * call-to-action button, so neither is repeated in the link row.
 */
const LINK_SECTIONS = HOME_SECTIONS.filter(
  (s) => s.id !== 'hero' && s.id !== 'contact',
);
const MENU_SECTIONS = HOME_SECTIONS.filter((s) => s.id !== 'hero');

interface HomeNavProps {
  activeId: string;
  onNavigate: (id: string) => void;
}

/**
 * A slim translucent bar over the hero. It slides away while the reader
 * scrolls down and returns as soon as they scroll back up.
 */
export function HomeNav({ activeId, onNavigate }: HomeNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useScrollLock(menuOpen);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > 160 && y > previous);
  });

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const go = (id: string) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 text-foreground"
      animate={{ y: hidden && !menuOpen ? '-100%' : '0%' }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      // A keyboard user tabbing into the hidden bar should see it.
      onFocusCapture={() => setHidden(false)}
    >
      <nav
        aria-label="Homepage sections"
        className={cn(
          'border-b transition-colors duration-300',
          scrolled || menuOpen
            ? 'border-foreground/10 bg-background/85 backdrop-blur-xl'
            : 'border-foreground/10 bg-foreground/[0.04] backdrop-blur-sm',
        )}
      >
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-5 sm:px-8">
          <a
            href="/"
            aria-label={`${SITE.name} — reload home page`}
            className="flex items-center gap-2.5 font-display text-xl font-medium tracking-[-0.03em]"
          >
            <img
              src="/logo-mark.png"
              alt=""
              aria-hidden="true"
              className="size-8 shrink-0 rounded-lg"
            />
            {SITE.name}
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {LINK_SECTIONS.map((section) => {
              const active = activeId === section.id;
              return (
                <li key={section.id}>
                  <button
                    type="button"
                    onClick={() => go(section.id)}
                    aria-current={active ? 'true' : undefined}
                    className={cn(
                      'rounded px-3 py-2 text-sm transition-colors',
                      active
                        ? 'text-foreground'
                        : 'text-foreground/70 hover:text-foreground',
                    )}
                  >
                    {section.label}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <HomeButton
              className="hidden md:inline-flex"
              onClick={() => go('contact')}
            >
              Let&apos;s talk
            </HomeButton>
            <button
              type="button"
              className="inline-flex size-10 items-center justify-center rounded md:hidden"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? (
                <X className="size-5" />
              ) : (
                <Menu className="size-5" />
              )}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-16 z-40 bg-background/95 backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col px-5 py-4">
              {MENU_SECTIONS.map((section, i) => (
                <motion.li
                  key={section.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i }}
                  className="border-b border-foreground/10 last:border-0"
                >
                  <button
                    type="button"
                    onClick={() => go(section.id)}
                    className={cn(
                      'w-full py-4 text-left font-display text-3xl tracking-tight',
                      activeId === section.id
                        ? 'text-foreground'
                        : 'text-foreground/60',
                    )}
                  >
                    {section.label}
                  </button>
                </motion.li>
              ))}
            </ul>
            <div className="px-5 pt-2">
              <HomeButton asChild variant="outline" className="w-full py-3">
                <Link to="/articles">
                  Articles
                  <ArrowUpRight />
                </Link>
              </HomeButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
