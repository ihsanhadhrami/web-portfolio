import { ArrowUpRight } from 'lucide-react';
import { SITE } from '@/constants/site';
import { Container } from '@/components/ui/container';
import { ScrollFade } from '@/components/animations/scroll-fade';
import { ContactForm } from '@/components/sections/contact-form';
import { CmButton } from './cm-button';

/**
 * The form sits right on the homepage, next to the pitch. Email stays as
 * the second route, as on /contact.
 */
export function ContactSection() {
  return (
    <section
      id="contact"
      className="dark relative isolate overflow-hidden py-24 text-white sm:py-32"
    >
      <div aria-hidden="true" className="cm-beams -z-10" />
      <div aria-hidden="true" className="cm-scrim -z-10" />
      <Container className="grid items-start gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <ScrollFade className="flex flex-col gap-6">
          <h2 className="font-display text-4xl font-normal tracking-[-0.02em] text-balance sm:text-5xl">
            Let&apos;s talk about your operations
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-pretty text-white/85 sm:text-base">
            Tell me what your team repeats every week, what keeps breaking, and
            what you would stop doing by hand tomorrow. {SITE.availability}.
          </p>
          <CmButton asChild variant="outline" className="w-fit">
            <a href={`mailto:${SITE.email}`}>
              Email me instead
              <ArrowUpRight />
            </a>
          </CmButton>
        </ScrollFade>

        <ScrollFade from={0.3}>
          <ContactForm variant="underline" />
        </ScrollFade>
      </Container>
    </section>
  );
}
