import { Seo } from '@/components/seo';
import { PageHeader } from '@/components/sections/page-header';
import { Section } from '@/components/ui/section';
import { services } from '@/data/services';
import { ServiceCard } from '@/components/cards/service-card';
import { Stagger, StaggerItem } from '@/components/animations/stagger';
import { ContactCta } from '@/components/sections/contact-cta';

const PROCESS = [
  {
    step: '01',
    title: 'Map the process',
    description:
      'We walk through how the work is done today, step by step, including what goes wrong and who needs to know when it does.',
  },
  {
    step: '02',
    title: 'Build with checks',
    description:
      'Each automation validates its input before it writes anything, and every failure path sends a clear alert instead of failing silently.',
  },
  {
    step: '03',
    title: 'Test with real runs',
    description:
      'Test bookings or payments go through the whole flow, including the failure cases, before anything goes live.',
  },
  {
    step: '04',
    title: 'Hand over',
    description:
      'You run it from tools you already use, such as Notion, Google Sheets, or Telegram, with notes on how to fix the problems it reports.',
  },
] as const;

export default function ServicesPage() {
  return (
    <>
      <Seo
        title="Services"
        description="Business process automation, payments and delivery, AI assistants with RAG, and Arabic–English workflows."
        path="/services"
      />
      <PageHeader
        eyebrow="Services"
        title="How I can help."
        description="I automate the work behind bookings, orders, and support, and build AI that is measured before it ships."
      />

      <Section>
        <Stagger className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {services.map((service) => (
            <StaggerItem key={service.id} className="h-full">
              <ServiceCard service={service} />
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section className="border-t border-border">
        <div className="flex flex-col gap-4">
          <span className="text-sm font-medium text-primary">How I work</span>
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            From manual steps to a working automation.
          </h2>
        </div>

        <Stagger className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((phase) => (
            <StaggerItem
              key={phase.step}
              className="flex flex-col gap-3 bg-card p-6 sm:p-8"
            >
              <span className="font-mono text-sm text-primary">
                {phase.step}
              </span>
              <h3 className="text-lg font-semibold tracking-tight">
                {phase.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {phase.description}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <ContactCta />
    </>
  );
}
