import { useEffect, useState } from 'react';

/**
 * Scroll-spy for the homepage. A section is current while it crosses the
 * middle of the viewport, which works for sections of any height (the
 * About section is several screens tall). IntersectionObserver rather
 * than a scroll listener, so the nav re-renders only when the answer
 * changes, not on every frame.
 */
export function useActiveSection(ids: readonly string[]): string {
  const [active, setActive] = useState<string>(ids[0] ?? '');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-50% 0px -50% 0px', threshold: 0 },
    );

    ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
      .forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [ids]);

  return active;
}
