
import { useSearchParams } from 'react-router';
import { motion } from 'motion/react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Container } from '@/components/ui/Container';
import { siteConfig } from '@/config/site';
import { trackEvent } from '@/lib/analytics';
import { Phone, Mail, MapPin, MessageCircle, Check, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const TOPICS = [
  { id: 'course', label: 'Course details' },
  { id: 'batch', label: 'Batch dates & seats' },
  { id: 'callback', label: 'A call-back' },
  { id: 'other', label: 'Something else' },
] as const;

type TopicId = (typeof TOPICS)[number]['id'];

const schema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  phone: z
    .string()
    .regex(/^(\+91[\s-]?)?[6-9]\d{9}$/, 'Please enter a valid Indian mobile number'),
  email: z.string().email('Please enter a valid email address'),
  topic: z.string().min(1, 'Please select a topic'),
  message: z.string().optional(),
  consent: z.boolean().refine((v) => v, 'Please accept to continue'),
  _gotcha: z.string().optional(), // honeypot
});

type FormData = z.infer<typeof schema>;

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function Contact() {
  const [searchParams] = useSearchParams();
  const topicParam = searchParams.get('topic') as TopicId | null;
  const [status, setStatus] = useState<Status>('idle');

  const {
    register,
    handleSubmit,
    control,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      topic: topicParam && TOPICS.some((t) => t.id === topicParam) ? topicParam : '',
      consent: false,
      _gotcha: '',
    },
  });

  const selectedTopic = watch('topic');

  const onSubmit = async (data: FormData) => {
    const { _gotcha, ...payload } = data;
    if (_gotcha) return; // honeypot hit

    if (!siteConfig.formspreeId) {
      toast.error('Contact form not configured. Please call or email us directly.');
      return;
    }

    setStatus('loading');
    trackEvent('form_submit_contact', { topic: data.topic });

    try {
      const res = await fetch(`https://formspree.io/f/${siteConfig.formspreeId}`, {
        method: 'POST',
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...payload,
          _subject: `New enquiry – ${data.topic} – ${data.name}`,
          _source: 'stapletrading.com/contact',
        }),
      });

      if (res.ok) {
        setStatus('success');
        trackEvent('form_success_contact');
      } else {
        throw new Error('Form submission failed');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <title>Contact · Staple Trading Academy</title>
      <meta name="description" content="Get in touch with Staple Trading Academy. Call, WhatsApp, email or fill the form to ask about the course or batch dates." />

      <section className="pt-32 pb-20 bg-[var(--color-bg)]">
        <Container>
          <div className="max-w-2xl mb-12">
            <span className="text-mono text-[var(--color-brand)]">Talk to us</span>
            <h1 className="text-h1 mt-3 mb-4">Ask us anything</h1>
            <p className="text-[var(--color-text-muted)] text-lg">
              We're a small team and we respond quickly. Use any channel you prefer.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact cards */}
            <div className="flex flex-col gap-4">
              <a
                href={siteConfig.phone.primaryTel}
                className="flex items-center gap-4 p-5 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl hover:border-[var(--color-brand)]/40 transition-colors group"
                onClick={() => trackEvent('click_call_contact')}
              >
                <div className="w-11 h-11 rounded-xl bg-[var(--color-brand)]/10 flex items-center justify-center group-hover:bg-[var(--color-brand)] transition-colors">
                  <Phone size={18} className="text-[var(--color-brand)] group-hover:text-white transition-colors" />
                </div>
                <div>
                  <p className="text-mono text-[var(--color-text-muted)] mb-0.5">Call us</p>
                  <p className="font-semibold">{siteConfig.phone.primaryDisplay}</p>
                  {siteConfig.phone.secondary && (
                    <p className="text-sm text-[var(--color-text-muted)]">{siteConfig.phone.secondaryDisplay}</p>
                  )}
                </div>
              </a>

              <a
                href={siteConfig.whatsapp.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl hover:border-[#25D366]/40 transition-colors group"
                onClick={() => trackEvent('click_whatsapp_contact')}
              >
                <div className="w-11 h-11 rounded-xl bg-[#25D366]/10 flex items-center justify-center group-hover:bg-[#25D366] transition-colors">
                  <MessageCircle size={18} className="text-[#25D366] group-hover:text-white transition-colors" />
                </div>
                <div>
                  <p className="text-mono text-[var(--color-text-muted)] mb-0.5">WhatsApp</p>
                  <p className="font-semibold">Message us</p>
                  <p className="text-sm text-[var(--color-text-muted)]">We'll reply within hours</p>
                </div>
              </a>

              <a
                href={`mailto:${siteConfig.email.primary}`}
                className="flex items-center gap-4 p-5 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl hover:border-[var(--color-brand)]/40 transition-colors group"
                onClick={() => trackEvent('click_email_contact')}
              >
                <div className="w-11 h-11 rounded-xl bg-[var(--color-brand)]/10 flex items-center justify-center group-hover:bg-[var(--color-brand)] transition-colors">
                  <Mail size={18} className="text-[var(--color-brand)] group-hover:text-white transition-colors" />
                </div>
                <div>
                  <p className="text-mono text-[var(--color-text-muted)] mb-0.5">Email</p>
                  <p className="font-semibold">{siteConfig.email.primary}</p>
                  <p className="text-sm text-[var(--color-text-muted)]">{siteConfig.email.secondary}</p>
                </div>
              </a>

              <div className="flex items-start gap-4 p-5 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
                <div className="w-11 h-11 rounded-xl bg-[var(--color-surface-alt)] flex items-center justify-center shrink-0">
                  <MapPin size={18} className="text-[var(--color-text-muted)]" />
                </div>
                <div>
                  <p className="text-mono text-[var(--color-text-muted)] mb-1">Visit us</p>
                  <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">{siteConfig.address.full}</p>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6">
              {status === 'success' ? (
                <div className="text-center py-8 flex flex-col items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-[var(--color-chart-green)]/10 flex items-center justify-center">
                    <Check size={28} className="text-[var(--color-chart-green)]" />
                  </div>
                  <h3 className="font-semibold text-xl">Message sent!</h3>
                  <p className="text-[var(--color-text-muted)]">We'll be in touch shortly. If it's urgent, call us directly.</p>
                  <a href={siteConfig.phone.primaryTel} className="text-[var(--color-brand)] font-semibold">
                    {siteConfig.phone.primaryDisplay}
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
                  {/* Honeypot */}
                  <input type="text" {...register('_gotcha')} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium mb-1" htmlFor="name">Name *</label>
                    <input
                      id="name"
                      {...register('name')}
                      className={cn(
                        'w-full px-4 py-2.5 rounded-xl border bg-[var(--color-bg)] text-[var(--color-text)] text-sm transition-colors',
                        errors.name ? 'border-[var(--color-chart-red)]' : 'border-[var(--color-border)] focus:border-[var(--color-brand)]',
                        'outline-none',
                      )}
                      placeholder="Your name"
                    />
                    {errors.name && <p className="text-xs text-[var(--color-chart-red)] mt-1">{errors.name.message}</p>}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium mb-1" htmlFor="phone">Phone *</label>
                    <input
                      id="phone"
                      type="tel"
                      {...register('phone')}
                      className={cn(
                        'w-full px-4 py-2.5 rounded-xl border bg-[var(--color-bg)] text-[var(--color-text)] text-sm transition-colors outline-none',
                        errors.phone ? 'border-[var(--color-chart-red)]' : 'border-[var(--color-border)] focus:border-[var(--color-brand)]',
                      )}
                      placeholder="+91 98765 43210"
                    />
                    {errors.phone && <p className="text-xs text-[var(--color-chart-red)] mt-1">{errors.phone.message}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium mb-1" htmlFor="email">Email *</label>
                    <input
                      id="email"
                      type="email"
                      {...register('email')}
                      className={cn(
                        'w-full px-4 py-2.5 rounded-xl border bg-[var(--color-bg)] text-[var(--color-text)] text-sm transition-colors outline-none',
                        errors.email ? 'border-[var(--color-chart-red)]' : 'border-[var(--color-border)] focus:border-[var(--color-brand)]',
                      )}
                      placeholder="you@example.com"
                    />
                    {errors.email && <p className="text-xs text-[var(--color-chart-red)] mt-1">{errors.email.message}</p>}
                  </div>

                  {/* Topic chips */}
                  <div>
                    <p className="block text-sm font-medium mb-2">I'm interested in *</p>
                    <input type="hidden" {...register('topic')} />
                    <div className="flex flex-wrap gap-2">
                      {TOPICS.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setValue('topic', t.id, { shouldValidate: true })}
                          className={cn(
                            'px-3 py-1.5 rounded-full text-xs font-medium border transition-all',
                            selectedTopic === t.id
                              ? 'bg-[var(--color-brand)] text-white border-[var(--color-brand)]'
                              : 'border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-brand)] hover:text-[var(--color-brand)]',
                          )}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                    {errors.topic && <p className="text-xs text-[var(--color-chart-red)] mt-1">{errors.topic.message}</p>}
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-medium mb-1" htmlFor="message">Message (optional)</label>
                    <textarea
                      id="message"
                      {...register('message')}
                      rows={3}
                      className="w-full px-4 py-2.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] text-sm transition-colors outline-none focus:border-[var(--color-brand)] resize-none"
                      placeholder="Anything else you'd like to share…"
                    />
                  </div>

                  {/* Consent */}
                  <div>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <Controller
                        name="consent"
                        control={control}
                        render={({ field }) => (
                          <input
                            type="checkbox"
                            checked={field.value}
                            onChange={field.onChange}
                            className="mt-0.5 w-4 h-4 rounded border-[var(--color-border)] accent-[var(--color-brand)]"
                          />
                        )}
                      />
                      <span className="text-xs text-[var(--color-text-muted)]">
                        I agree to Staple Trading Academy contacting me about my enquiry. I have read the{' '}
                        <a href="/privacy-policy" className="text-[var(--color-brand)] underline" target="_blank">Privacy Policy</a>.
                      </span>
                    </label>
                    {errors.consent && <p className="text-xs text-[var(--color-chart-red)] mt-1">{errors.consent.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[var(--color-brand)] text-white font-semibold hover:bg-[var(--color-brand-dark)] disabled:opacity-70 transition-colors"
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Sending…
                      </>
                    ) : (
                      'Send message'
                    )}
                  </button>

                  {status === 'error' && (
                    <div className="p-3 rounded-xl bg-[var(--color-chart-red)]/10 border border-[var(--color-chart-red)]/20">
                      <p className="text-xs text-[var(--color-chart-red)]">
                        Something went wrong. Please try again or{' '}
                        <a href={`mailto:${siteConfig.email.primary}`} className="underline">email us directly</a>.
                      </p>
                    </div>
                  )}

                  {!siteConfig.formspreeId && (
                    <p className="text-xs text-[var(--color-text-muted)] text-center">
                      Contact form not configured. Please call or email us.
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </Container>
      </section>
    </motion.div>
  );
}
