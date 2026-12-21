import { useState, type FormEvent } from 'react';
import { Loader2, Send, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type Status = 'idle' | 'submitting' | 'success' | 'error';

interface FormValues {
  name: string;
  email: string;
  message: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Worker route backing this form (worker/index.ts). */
const CONTACT_ENDPOINT = '/api/contact';

const inputClass =
  'w-full rounded-xl border border-input bg-secondary/30 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus-visible:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

/** Bare inputs with only a bottom rule, for dark gradient panels. */
const underlineInputClass =
  'w-full border-0 border-b border-foreground/30 bg-transparent px-0 py-2.5 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus-visible:border-primary focus-visible:outline-none';

interface ContactFormProps {
  /** `card` on /contact; `underline` on the homepage's gradient panel. */
  variant?: 'card' | 'underline';
}

export function ContactForm({ variant = 'card' }: ContactFormProps) {
  const underline = variant === 'underline';
  const fieldClass = underline ? underlineInputClass : inputClass;
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<FormValues>>({});
  const [status, setStatus] = useState<Status>('idle');
  /** Honeypot. Hidden from users and assistive tech; bots fill it in. */
  const [honeypot, setHoneypot] = useState('');

  function validate(): boolean {
    const next: Partial<FormValues> = {};
    if (!values.name.trim()) next.name = 'Please enter your name.';
    if (!EMAIL_RE.test(values.email))
      next.email = 'Please enter a valid email address.';
    if (values.message.trim().length < 10)
      next.message = 'Tell me a little more (at least 10 characters).';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, company: honeypot }),
      });

      // Deliberately strict: the SPA catch-all rewrites unknown paths to
      // index.html with a 200, so `res.ok` alone would report success even
      // when no backend exists. Requiring a JSON body with ok:true means a
      // misconfigured deploy shows a visible error instead of silently
      // swallowing the enquiry.
      const body: unknown = await res.json().catch(() => null);
      const delivered =
        res.ok &&
        typeof body === 'object' &&
        body !== null &&
        (body as { ok?: unknown }).ok === true;

      if (!delivered) throw new Error('Message was not delivered');

      setStatus('success');
      setValues({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  }

  function update<K extends keyof FormValues>(key: K, value: string) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  if (status === 'success') {
    return (
      <div
        role="status"
        className="flex flex-col items-center gap-4 rounded-2xl border border-border bg-card p-10 text-center"
      >
        <CheckCircle2 className="size-10 text-emerald-500" aria-hidden="true" />
        <h3 className="text-xl font-semibold tracking-tight">
          Message sent — thank you!
        </h3>
        <p className="max-w-sm text-sm text-muted-foreground">
          I'll get back to you within one to two business days. In the meantime,
          feel free to explore more of my work.
        </p>
        <Button variant="outline" size="sm" onClick={() => setStatus('idle')}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={
        underline
          ? 'relative flex flex-col gap-6'
          : 'flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 sm:p-8'
      }
    >
      {/*
        Honeypot. Hidden from sighted users via positioning (not
        `display:none`, which some bots detect) and from assistive tech via
        aria-hidden + tabIndex=-1, so it never reaches a real visitor.
      */}
      <div className="absolute left-[-9999px]" aria-hidden="true">
        <label htmlFor="company">Company (leave blank)</label>
        <input
          id="company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="text-sm font-medium">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          value={values.name}
          onChange={(e) => update('name', e.target.value)}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'name-error' : undefined}
          className={cn(fieldClass, errors.name && 'border-destructive')}
          placeholder="Jane Doe"
        />
        {errors.name && (
          <p id="name-error" className="text-xs text-destructive">
            {errors.name}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="text-sm font-medium">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={(e) => update('email', e.target.value)}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
          className={cn(fieldClass, errors.email && 'border-destructive')}
          placeholder="jane@company.com"
        />
        {errors.email && (
          <p id="email-error" className="text-xs text-destructive">
            {errors.email}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-sm font-medium">
          Project details
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={values.message}
          onChange={(e) => update('message', e.target.value)}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className={cn(
            fieldClass,
            'resize-none',
            errors.message && 'border-destructive',
          )}
          placeholder="Tell me about your project, timeline, and goals…"
        />
        {errors.message && (
          <p id="message-error" className="text-xs text-destructive">
            {errors.message}
          </p>
        )}
      </div>

      {status === 'error' && (
        <p role="alert" className="text-sm text-destructive">
          Something went wrong sending your message. Please email me directly.
        </p>
      )}

      <Button
        type="submit"
        size="lg"
        disabled={status === 'submitting'}
        className={
          underline
            ? 'w-fit rounded-[3px] border border-foreground/60 bg-transparent text-foreground hover:bg-foreground/5'
            : 'w-full'
        }
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Sending…
          </>
        ) : (
          <>
            Send message
            <Send className="size-4" />
          </>
        )}
      </Button>
    </form>
  );
}
