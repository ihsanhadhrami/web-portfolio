import { useCallback, useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { Seo } from '@/components/seo';
import { HOME_SECTIONS, SITE, SOCIAL_LINKS } from '@/constants/site';
import { services } from '@/data/services';
import { useActiveSection } from '@/hooks/use-active-section';
import { useSmoothScroll } from '@/hooks/use-smooth-scroll';
import { HomeNav } from '@/components/sections/home/home-nav';
import { HeroSection } from '@/components/sections/home/hero-section';
import { AboutSection } from '@/components/sections/home/about-section';
import { SkillsSection } from '@/components/sections/home/skills-section';
import { WorkSection } from '@/components/sections/home/work-section';
import { WritingSection } from '@/components/sections/home/writing-section';
import { ContactSection } from '@/components/sections/home/contact-section';
import { ServicesSection } from '@/components/sections/home/services-section';
import { BandSection } from '@/components/sections/home/band-section';
import { CertificatesSection } from '@/components/sections/home/certificates-section';
import { HomeFooter } from '@/components/sections/home/home-footer';
import { PageLoader } from '@/components/sections/home/page-loader';

const PERSON_ID = `${SITE.url}/#person`;
const WEBSITE_ID = `${SITE.url}/#website`;
const SERVICE_ID = `${SITE.url}/#service`;

/** Module-level so the scroll-spy's dependency array stays stable. */
const SECTION_IDS = HOME_SECTIONS.map((section) => section.id);

/** The intro loader plays once per browser session, not on every visit. */
const LOADER_KEY = 'ih-intro-seen';

function shouldShowLoader(): boolean {
  try {
    return sessionStorage.getItem(LOADER_KEY) === null;
  } catch {
    return false;
  }
}

/** Real profile links only — excludes the mailto: entry, which isn't a profile URL. */
const profileUrls = SOCIAL_LINKS.filter((link) =>
  link.href.startsWith('http'),
).map((link) => link.href);

const personJsonLd = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: SITE.name,
  jobTitle: SITE.role,
  description: SITE.shortBio,
  url: SITE.url,
  image: `${SITE.url}/profile.jpg`,
  email: `mailto:${SITE.email}`,
  sameAs: profileUrls,
};

const websiteJsonLd = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: SITE.url,
  name: SITE.name,
  description: SITE.shortBio,
  inLanguage: 'en',
  publisher: { '@id': PERSON_ID },
};

/**
 * Represents the freelance services actually listed on /services — not a
 * registered business with a physical address, so no address, telephone,
 * priceRange, or rating is declared. Omitting those is correct: Google
 * simply ignores absent optional fields rather than penalizing them, and
 * fabricating any of them would violate schema.org's factual-accuracy
 * guidelines.
 */
const professionalServiceJsonLd = {
  '@type': 'ProfessionalService',
  '@id': SERVICE_ID,
  name: `${SITE.name} — AI Automation Engineering`,
  description: SITE.shortBio,
  url: `${SITE.url}/services`,
  image: `${SITE.url}/og-image.png`,
  areaServed: 'Worldwide',
  provider: { '@id': PERSON_ID },
  sameAs: profileUrls,
  makesOffer: services.map((service) => ({
    '@type': 'Offer',
    itemOffered: {
      '@type': 'Service',
      name: service.title,
      description: service.description,
    },
  })),
};

/**
 * One long, smooth-scrolled page in alternating dark and light panels.
 * Sections brighten and slide into place as they scroll by, and the About
 * section pins while its ring of results plays through.
 */
export default function HomePage() {
  const reduce = useReducedMotion();
  const lenisRef = useSmoothScroll();
  const activeId = useActiveSection(SECTION_IDS);
  const [loading, setLoading] = useState(() => !reduce && shouldShowLoader());

  const finishLoading = useCallback(() => {
    setLoading(false);
    try {
      sessionStorage.setItem(LOADER_KEY, '1');
    } catch {
      // Private mode can refuse storage; the loader just plays again.
    }
  }, []);

  const goToSection = useCallback(
    (id: string, immediate = false) => {
      const target = document.getElementById(id);
      if (!target) return;
      const lenis = lenisRef.current;
      if (lenis) lenis.scrollTo(target, { immediate, duration: 1.4 });
      // Native smooth scrolling is on in CSS and off under reduced motion.
      else target.scrollIntoView({ block: 'start' });
    },
    [lenisRef],
  );

  // Other pages link into a section with a hash (the nav's "About" goes
  // to /#about). Rendering happens after the browser's own anchor jump,
  // so the jump is repeated once the section exists.
  const { hash } = useLocation();
  useEffect(() => {
    const id = hash.slice(1);
    if ((SECTION_IDS as readonly string[]).includes(id)) goToSection(id, true);
  }, [hash, goToSection]);

  return (
    <>
      <Seo
        path="/"
        jsonLd={[websiteJsonLd, personJsonLd, professionalServiceJsonLd]}
      />

      <PageLoader visible={loading} onDone={finishLoading} />
      <HomeNav activeId={activeId} onNavigate={goToSection} />

      <main id="main">
        <HeroSection ready={!loading} onNavigate={goToSection} />
        <WorkSection />
        <ServicesSection />
        <SkillsSection />
        <AboutSection />
        <BandSection />
        <WritingSection />
        <ContactSection />
        <CertificatesSection />
      </main>

      <HomeFooter onNavigate={goToSection} />
    </>
  );
}
