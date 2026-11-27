import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { courseModules } from '@/content/course';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const ACCENT = 'var(--color-brand)';

export default function ModulesTeaser() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const markerRefs = useRef<Array<HTMLDivElement | null>>([]);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    if (reduced) return;

    const section = sectionRef.current;
    const track = trackRef.current;
    const line = lineRef.current;
    if (!section || !track || !line) return;

    // Calculate horizontal scroll distance
    const totalScrollWidth = track.scrollWidth - track.clientWidth;

    const ctx = gsap.context(() => {
      // Horizontal scroll pin
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${totalScrollWidth + window.innerHeight * 0.5}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Move the track horizontally
      tl.to(track, { x: -totalScrollWidth, ease: 'none' }, 0);

      // Fill the progress line in sync
      tl.fromTo(
        line,
        { scaleX: 0 },
        { scaleX: 1, ease: 'none', transformOrigin: 'left center' },
        0,
      );

      // Light up markers one-by-one
      const perCard = 1 / courseModules.length;
      courseModules.forEach((_, i) => {
        const marker = markerRefs.current[i];
        const card = cardRefs.current[i];
        const progress = i / courseModules.length;

        if (marker) {
          tl.to(
            marker,
            {
              backgroundColor: ACCENT,
              color: '#ffffff',
              scale: 1.2,
              ease: 'none',
              duration: perCard * 0.3,
            },
            progress,
          );
        }

        if (card) {
          tl.fromTo(
            card,
            { y: 20, opacity: 0.4 },
            { y: 0, opacity: 1, ease: 'power2.out', duration: perCard * 0.5 },
            progress,
          );
        }
      });
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  if (reduced) {
    // Static vertical fallback for reduced motion
    return (
      <section className="py-24 bg-[var(--color-surface)]">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              number="03 / 06"
              eyebrow="The roadmap"
              title="8 modules, one complete picture"
            />
            <Link
              to="/course"
              className="inline-flex items-center gap-2 text-[var(--color-brand)] font-semibold hover:gap-3 transition-all shrink-0"
              onClick={() => trackEvent('click_see_all_modules')}
            >
              See all modules <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {courseModules.map((module) => (
              <div
                key={module.number}
                className="bg-[var(--color-bg)] border border-[var(--color-border)] rounded-2xl p-5"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-8 rounded-lg bg-[var(--color-brand)] text-white flex items-center justify-center font-mono text-sm font-bold">
                    {String(module.number).padStart(2, '0')}
                  </span>
                  <h3 className="font-semibold text-sm leading-tight">{module.title}</h3>
                </div>
                <ul className="space-y-2">
                  {module.bullets.map((b, j) => (
                    <li key={j} className="flex items-start gap-2 text-xs text-[var(--color-text-muted)]">
                      <span className="w-1 h-1 rounded-full bg-[var(--color-brand)] mt-1.5 shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      className="bg-[var(--color-surface)] overflow-hidden"
      style={{ height: '100vh' }}
      aria-label="Course modules roadmap"
    >
      {/* Top header — always visible while pinned */}
      <div className="pt-16 pb-6">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <SectionHeading
              number="03 / 06"
              eyebrow="The roadmap"
              title="8 modules, one complete picture"
            />
            <Link
              to="/course"
              className="inline-flex items-center gap-2 text-[var(--color-brand)] font-semibold hover:gap-3 transition-all shrink-0 text-sm"
              onClick={() => trackEvent('click_see_all_modules')}
            >
              See all modules <ArrowRight size={16} />
            </Link>
          </div>

          {/* Timeline progress track */}
          <div className="relative mt-8 mb-6">
            {/* Background rail */}
            <div className="h-px bg-[var(--color-border)] w-full relative">
              {/* Filled progress line */}
              <div
                ref={lineRef}
                className="absolute inset-0 bg-[var(--color-brand)] origin-left"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>
            {/* Numbered markers */}
            <div
              className="absolute top-0 left-0 w-full flex justify-between"
              style={{ transform: 'translateY(-50%)' }}
            >
              {courseModules.map((module, i) => (
                <div
                  key={module.number}
                  ref={(el) => { markerRefs.current[i] = el; }}
                  className="w-7 h-7 rounded-full border-2 border-[var(--color-border)] bg-[var(--color-surface)] flex items-center justify-center font-mono text-[10px] font-bold text-[var(--color-text-muted)] transition-shadow"
                  style={{ marginLeft: i === 0 ? '0' : undefined, marginRight: i === courseModules.length - 1 ? '0' : undefined }}
                  aria-label={`Module ${module.number}`}
                >
                  {String(module.number).padStart(2, '0')}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </div>

      {/* Horizontal scroll track — cards */}
      <div className="overflow-hidden px-8 md:px-16">
        <div
          ref={trackRef}
          className="flex gap-5 will-change-transform"
          style={{ width: 'max-content' }}
        >
          {/* Left padding card to start flush */}
          <div className="w-4 shrink-0" />
          {courseModules.map((module, i) => (
            <div
              key={module.number}
              ref={(el) => { cardRefs.current[i] = el; }}
              className="w-72 md:w-80 shrink-0 bg-[var(--color-bg)] border border-[var(--color-border)] rounded-2xl p-6 opacity-40 will-change-transform group hover:border-[var(--color-brand)]/40 transition-colors duration-300"
            >
              {/* Module badge */}
              <div className="flex items-center gap-3 mb-5">
                <span
                  className="w-10 h-10 rounded-xl flex items-center justify-center font-mono text-sm font-bold text-white shrink-0"
                  style={{ background: `var(--color-brand)` }}
                >
                  {String(module.number).padStart(2, '0')}
                </span>
                <h3 className="font-semibold text-[var(--color-text)] leading-tight text-sm">
                  {module.title}
                </h3>
              </div>

              {/* Thin divider */}
              <div className="h-px bg-[var(--color-border)] mb-4 group-hover:bg-[var(--color-brand)]/20 transition-colors" />

              {/* Bullets */}
              <ul className="space-y-2.5">
                {module.bullets.map((b, j) => (
                  <li key={j} className="flex items-start gap-2.5 text-xs text-[var(--color-text-muted)] leading-relaxed">
                    <span
                      className="w-1.5 h-1.5 rounded-full mt-1 shrink-0"
                      style={{ background: `var(--color-brand)` }}
                    />
                    {b}
                  </li>
                ))}
              </ul>

              {/* Module number large bg decoration */}
              <div
                className="mt-5 text-right font-mono font-black text-6xl leading-none select-none pointer-events-none"
                style={{ color: `var(--color-brand)`, opacity: 0.05 }}
                aria-hidden="true"
              >
                {String(module.number).padStart(2, '0')}
              </div>
            </div>
          ))}
          {/* Right padding */}
          <div className="w-16 shrink-0" />
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-xs text-[var(--color-text-muted)] pointer-events-none">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M4 8l6 6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Scroll to explore
      </div>
    </section>
  );
}
