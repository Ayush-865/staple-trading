import { motion } from 'motion/react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { courseModules, courseHighlights, courseWhoFor, courseNotFor } from '@/content/course';
import { Accordion } from '@/components/ui/Accordion';
import { courseFaqs } from '@/content/faqs';
import { Avatar } from '@/components/ui/Avatar';
import { team } from '@/content/team';
import { siteConfig } from '@/config/site';
import { Link } from 'react-router';
import { ArrowRight, Check, X, MessageCircle } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import ReviewsSection from '@/components/sections/ReviewsSection';

const trainer = team[0]!;

export default function Course() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <title>Course Details · Staple Trading Academy</title>
      <meta
        name="description"
        content="8-week stock market course for beginners. 8 modules, ₹50,000 virtual practice capital, live sessions with NSE-certified trainers on Zerodha Kite."
      />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-[var(--color-bg)]">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <span className="text-mono text-[var(--color-brand)]">The course</span>
              <h1 className="text-h1 mt-3 mb-4">
                Investing & Trading in the Stock Market for Beginners
              </h1>
              <p className="text-[var(--color-text-muted)] text-lg leading-relaxed mb-8">
                Ideal for anyone starting from scratch. 8 weeks, 8 modules, live practice with ₹50,000 virtual capital on Zerodha Kite — all with NSE-certified guidance.
              </p>

              {/* Highlights grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
                {courseHighlights.map((h) => (
                  <div key={h.label} className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-3">
                    <p className="text-mono text-[var(--color-text-muted)] mb-1">{h.label}</p>
                    <p className="font-semibold text-[var(--color-text)]">{h.value}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--color-brand)] text-white font-semibold hover:bg-[var(--color-brand-dark)] transition-colors"
                  onClick={() => trackEvent('click_enrol_course_hero')}
                >
                  Reserve a seat <ArrowRight size={16} />
                </Link>
                <a
                  href={siteConfig.whatsapp.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[var(--color-border)] font-semibold hover:bg-[var(--color-surface-alt)] transition-colors"
                  onClick={() => trackEvent('click_whatsapp_course')}
                >
                  <MessageCircle size={16} />
                  Ask a question
                </a>
              </div>
            </div>

            {/* Fee card */}
            <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-8 sticky top-24">
              <p className="text-mono text-[var(--color-text-muted)] mb-2">Program fee</p>
              <p className="text-5xl font-bold text-[var(--color-brand)] mb-1">{siteConfig.course.feeFormatted}</p>
              <p className="text-sm text-[var(--color-text-muted)] mb-6">Includes live sessions, recordings and virtual practice access</p>

              <ul className="space-y-3 mb-6">
                {[
                  '8 weeks of structured sessions',
                  'Live sessions with Q&A',
                  'All sessions recorded',
                  '₹50,000 virtual practice capital',
                  'Real Zerodha Kite platform',
                  'Small batch for personal attention',
                  'Support after course completion',
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
                    <Check size={14} className="text-[var(--color-chart-green)] shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                to="/contact"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[var(--color-brand)] text-white font-semibold hover:bg-[var(--color-brand-dark)] transition-colors"
                onClick={() => trackEvent('click_enrol_course_card')}
              >
                Reserve a seat
              </Link>

              <p className="text-xs text-[var(--color-text-muted)] mt-4 leading-relaxed">
                {siteConfig.regulatory}
              </p>

              {siteConfig.nextBatchLabel && (
                <div className="mt-4 p-3 bg-[var(--color-brand)]/10 rounded-xl border border-[var(--color-brand)]/20">
                  <p className="text-xs text-[var(--color-brand)] font-semibold">{siteConfig.nextBatchLabel}</p>
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* Modules */}
      <section className="py-20 bg-[var(--color-surface)]">
        <Container>
          <SectionHeading
            eyebrow="Curriculum"
            title="The 8 modules"
            subtitle="A logical sequence that builds on itself — from basics to strategy."
            className="mb-12"
          />
          <div className="grid md:grid-cols-2 gap-6">
            {courseModules.map((module, i) => (
              <motion.div
                key={module.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                className="bg-[var(--color-bg)] border border-[var(--color-border)] rounded-2xl p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-9 h-9 rounded-xl bg-[var(--color-brand)] text-white flex items-center justify-center font-mono text-sm font-bold shrink-0">
                    {String(module.number).padStart(2, '0')}
                  </span>
                  <h3 className="font-semibold text-[var(--color-text)]">{module.title}</h3>
                </div>
                <ul className="space-y-2">
                  {module.bullets.map((b, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-[var(--color-text-muted)]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-brand)] mt-1.5 shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Who it's for */}
      <section className="py-20 bg-[var(--color-bg)]">
        <Container>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <SectionHeading eyebrow="Right fit" title="Who this is for" className="mb-6" />
              <ul className="space-y-3">
                {courseWhoFor.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[var(--color-text-muted)]">
                    <Check size={16} className="text-[var(--color-chart-green)] mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <SectionHeading eyebrow="Not the right fit" title="Who this isn't for" className="mb-6" />
              <ul className="space-y-3">
                {courseNotFor.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[var(--color-text-muted)]">
                    <X size={16} className="text-[var(--color-chart-red)] mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Trainer */}
      <section className="py-20 bg-[var(--color-surface)]">
        <Container>
          <SectionHeading eyebrow="Your trainer" title="Led by Varun Pandya" className="mb-10" />
          <div className="flex flex-col sm:flex-row gap-8 items-start max-w-4xl">
            <Avatar
              name={trainer.name}
              src={trainer.photo}
              size="lg"
              className="shrink-0 !w-40 !h-40 md:!w-48 md:!h-48"
            />
            <div>
              <h3 className="font-semibold text-xl mb-1">{trainer.name}</h3>
              <p className="text-[var(--color-brand)] text-sm mb-3">{trainer.role}</p>
              <p className="text-[var(--color-text-muted)] leading-relaxed mb-3">{trainer.bio}</p>
              {trainer.registrationNo && (
                <p className="text-xs font-mono text-[var(--color-text-muted)] mb-4">
                  NSE Registration: {trainer.registrationNo}
                </p>
              )}
              {trainer.quote && (
                <blockquote className="border-l-2 border-[var(--color-brand)] pl-4 italic text-[var(--color-text-muted)]">
                  "{trainer.quote}"
                </blockquote>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* Reviews */}
      <ReviewsSection />

      {/* FAQ */}
      <section className="py-20 bg-[var(--color-bg)]">
        <Container>
          <div className="grid lg:grid-cols-2 gap-16">
            <SectionHeading
              eyebrow="FAQ"
              title="Common questions"
              subtitle="Still have questions? Just ask — we respond quickly."
            />
            <Accordion items={courseFaqs} />
          </div>
        </Container>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-[var(--color-brand)]">
        <Container className="text-center flex flex-col items-center gap-5">
          <h2 className="text-h2 text-white">Ready to start?</h2>
          <p className="text-white/80 max-w-lg">Seats are limited. Reach out to check the next batch date.</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white text-[var(--color-brand)] font-bold hover:scale-105 transition-transform"
              onClick={() => trackEvent('click_enrol_course_bottom')}
            >
              Reserve a seat <ArrowRight size={18} />
            </Link>
            <a
              href={siteConfig.whatsapp.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white/10 text-white font-semibold hover:bg-white/20 transition-colors border border-white/20"
              onClick={() => trackEvent('click_whatsapp_course_bottom')}
            >
              <MessageCircle size={18} /> Talk to us
            </a>
          </div>
          <p className="text-xs text-white/60 max-w-xl mt-2">{siteConfig.regulatory}</p>
        </Container>
      </section>
    </motion.div>
  );
}
