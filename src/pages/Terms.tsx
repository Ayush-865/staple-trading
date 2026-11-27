import { motion } from 'motion/react';
import { useState, useEffect, useRef } from 'react';
import { Container } from '@/components/ui/Container';
import { Prose } from '@/components/ui/Prose';
import { termsSections, termsLastUpdated, LEGAL_ENTITY, REGISTERED_OFFICE } from '@/content/legal/terms';
import { siteConfig } from '@/config/site';

export default function Terms() {
  const [activeSection, setActiveSection] = useState('');
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible?.target.id) setActiveSection(visible.target.id);
      },
      { rootMargin: '-20% 0% -60% 0%' },
    );

    const sections = contentRef.current?.querySelectorAll('section[id]');
    sections?.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
      <title>Terms & Conditions · Staple Trading Academy</title>
      <meta name="description" content="Terms and Conditions for Staple Trading Academy." />

      <section className="pt-32 pb-8 bg-[var(--color-bg)]">
        <Container>
          <span className="text-mono text-[var(--color-brand)]">Legal</span>
          <h1 className="text-h1 mt-3 mb-2">Terms & Conditions</h1>
          <p className="text-sm text-[var(--color-text-muted)]">Last updated: {termsLastUpdated}</p>

          <div className="mt-3 p-4 rounded-xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/30">
            <p className="text-xs text-amber-700 dark:text-amber-400 font-semibold">
              ⚠️ DRAFT — This document has not been reviewed by a qualified lawyer. The Academy must obtain legal advice before relying on this text.
            </p>
          </div>
        </Container>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid lg:grid-cols-[260px_1fr] gap-12">
          {/* Sticky TOC */}
          <nav className="hidden lg:block self-start sticky top-28" aria-label="Table of contents">
            <p className="text-mono text-[var(--color-text-muted)] mb-3">Contents</p>
            <ul className="space-y-1">
              {termsSections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className={`block text-sm py-1 transition-colors ${
                      activeSection === s.id
                        ? 'text-[var(--color-brand)] font-semibold'
                        : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                    }`}
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Content */}
          <div ref={contentRef} className="max-w-3xl">
            <Prose>
              <p>
                These Terms and Conditions govern your use of the website and programmes offered by{' '}
                <strong>{LEGAL_ENTITY}</strong>, located at {REGISTERED_OFFICE}.
              </p>

              {termsSections.map((section, i) => (
                <section key={section.id} id={section.id} className="mt-10 scroll-mt-28">
                  <h2>{i + 1}. {section.title}</h2>
                  {section.content.split('\n\n').map((para, j) => (
                    para.startsWith('•') ? (
                      <ul key={j}>
                        {para.split('\n').map((line, k) => (
                          <li key={k}>{line.replace('• ', '')}</li>
                        ))}
                      </ul>
                    ) : (
                      <p key={j}>{para}</p>
                    )
                  ))}
                </section>
              ))}

              <div className="mt-10 p-4 rounded-xl bg-[var(--color-surface-alt)] border border-[var(--color-border)]">
                <p className="text-sm"><strong>Contact</strong></p>
                <p className="text-sm">For any questions about these Terms, contact us at: <a href={`mailto:${siteConfig.email.primary}`}>{siteConfig.email.primary}</a></p>
              </div>
            </Prose>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
