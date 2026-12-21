import { DELIVERY_TIME } from '@/data/home';
import { ScrollFade } from '@/components/animations/scroll-fade';
import { Container } from '@/components/ui/container';

/** A short gradient strip between sections: one line, one number. */
export function BandSection() {
  return (
    <section
      aria-label="In one line"
      className="relative isolate overflow-hidden py-14 text-foreground"
    >
      <div aria-hidden="true" className="home-wave -z-10" />
      <Container>
        <ScrollFade
          from={0.25}
          y={16}
          className="grid items-center gap-8 lg:grid-cols-[1fr_auto_1.2fr]"
        >
          <p className="font-display text-3xl leading-tight font-normal tracking-tight sm:text-4xl">
            Grow the business.
            <br />
            Not the busywork.
          </p>
          <p className="flex items-center gap-4">
            <span className="font-display text-2xl font-light">Delivery</span>
            <span className="text-xs leading-tight text-foreground/80">
              Checkout
              <br />
              to inbox
            </span>
            <span className="border border-foreground/60 px-2 py-1 font-mono text-sm">
              {DELIVERY_TIME}
            </span>
          </p>
          <p className="text-sm leading-relaxed text-pretty text-foreground/85 lg:text-right">
            Payments, bookings, and follow-ups run on their own, so people spend
            their time on customers instead of on spreadsheets.
          </p>
        </ScrollFade>
      </Container>
    </section>
  );
}
