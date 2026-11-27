import { motion } from 'motion/react';
import { useState, useEffect, useRef } from 'react';
import { Container } from '@/components/ui/Container';
import { Prose } from '@/components/ui/Prose';
import { privacySections, privacyLastUpdated } from '@/content/legal/privacy';
import { siteConfig } from '@/config/site';

export default function Privacy() {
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
      <title>Privacy Policy · Staple Trading Academy</title>
      <meta name="description" content="Privacy Policy for Staple Trading Academy." />

      <section className="pt-32 pb-8 bg-[var(--color-bg)]">
        <Container>
          <span className="text-mono text-[var(--color-brand)]">Legal</span>
          <h1 className="text-h1 mt-3 mb-2">Privacy Policy</h1>
          <p className="text-sm text-[var(--color-text-muted)]">Last updated: {privacyLastUpdated}</p>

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
              {privacySections.map((s) => (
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
              {privacySections.map((section, i) => (
                <section key={section.id} id={section.id} className="mt-10 scroll-mt-28">
                  <h2>{i + 1}. {section.title}</h2>
                  {section.content.split('\n\n').map((para, j) => (
                    para.startsWith('•') ? (
                      <ul key={j}>
                        {para.split('\n').filter(l => l.startsWith('•')).map((line, k) => (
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
                <p className="text-sm"><strong>Contact our Grievance Officer</strong></p>
                <p className="text-sm">
                  Dipti Shah, Head of Finance<br />
                  <a href={`mailto:${siteConfig.email.secondary}`}>{siteConfig.email.secondary}</a><br />
                  {siteConfig.address.full}
                </p>
              </div>
            </Prose>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
