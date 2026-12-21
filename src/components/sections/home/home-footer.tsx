import { Link } from 'react-router-dom';
import { HOME_SECTIONS, SITE, SOCIAL_LINKS } from '@/constants/site';
import { Container } from '@/components/ui/container';
import { ScrollFade } from '@/components/animations/scroll-fade';

const PAGES = [
  { label: 'Projects', to: '/projects' },
  { label: 'Articles', to: '/articles' },
  { label: 'Services', to: '/services' },
  { label: 'Background', to: '/about/background' },
  { label: 'Contact', to: '/contact' },
];

interface HomeFooterProps {
  onNavigate: (id: string) => void;
}

/** The homepage's closing panel: wordmark, link columns, and copyright. */
export function HomeFooter({ onNavigate }: HomeFooterProps) {
  const sections = HOME_SECTIONS.filter((s) => s.id !== 'hero');
  const linkClass = 'text-sm text-white/80 transition-colors hover:text-white';

  return (
    <footer className="dark relative isolate overflow-hidden pt-20 pb-8 text-white">
      <div aria-hidden="true" className="cm-beams -z-10" />
      <Container>
        <ScrollFade from={0.3} y={20}>
          <p className="inline-flex items-center rounded-full border border-white/25 bg-white/10 p-0.5 text-xs">
            <span className="rounded-full bg-(--cm-indigo) px-2.5 py-1 font-medium">
              Open
            </span>
            <span className="px-2.5 py-1">{SITE.availability}</span>
          </p>
          <p className="mt-6 font-display text-5xl font-medium tracking-[-0.04em] sm:text-7xl">
            {SITE.name}
          </p>
        </ScrollFade>

        <div className="mt-14 grid grid-cols-2 gap-10 sm:grid-cols-3 lg:max-w-3xl">
          <nav aria-label="Footer">
            <p className="font-display text-xl">Home</p>
            <ul className="mt-3 flex flex-col gap-1.5">
              {sections.map((section) => (
                <li key={section.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(section.id)}
                    className={linkClass}
                  >
                    {section.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Pages">
            <p className="font-display text-xl">Pages</p>
            <ul className="mt-3 flex flex-col gap-1.5">
              {PAGES.map((page) => (
                <li key={page.to}>
                  <Link to={page.to} className={linkClass}>
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="font-display text-xl">Elsewhere</p>
            <ul className="mt-3 flex flex-col gap-1.5">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(link.href.startsWith('http')
                      ? { target: '_blank', rel: 'noreferrer' }
                      : {})}
                    className={linkClass}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-white/20 pt-6 text-xs text-white/75 sm:flex-row sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {SITE.name}
          </p>
          <p>{SITE.location}</p>
        </div>
      </Container>
    </footer>
  );
}
