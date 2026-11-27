import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { Container } from '@/components/ui/Container';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';

const differentiators = [
  {
    number: '01',
    title: 'Beginner-first curriculum',
    desc: 'No assumptions, no jargon walls. The course starts from zero — what a stock is, how exchanges work — and builds systematically over 8 weeks.',
    accent: 'var(--color-brand)',
  },
  {
    number: '02',
    title: 'Charts and fundamentals together',
    desc: 'Fundamentals tell you what to buy. Charts tell you when. We teach both so you have the full picture before every decision.',
    accent: 'var(--color-emerald)',
  },
  {
    number: '03',
    title: '₹50,000 virtual practice capital',
    desc: 'Practise in a live market environment with virtual money before you ever risk your own capital. Skill first, real money later.',
    accent: 'var(--color-gold)',
  },
  {
    number: '04',
    title: 'Real platform, real guidance',
    desc: "You train on Zerodha Kite — the platform you'll actually use — in a small batch with hands-on personal attention every session.",
    accent: 'var(--color-brand)',
  },
  {
    number: '05',
    title: 'Psychology before strategy',
    desc: 'Fear, greed and FOMO are the reason most traders fail. We address the mental game before the tactical one, every time.',
    accent: 'var(--color-emerald)',
  },
  {
    number: '06',
    title: 'Recordings so no session is lost',
    desc: 'Every live session is recorded and yours to revisit. Miss a class, need a rewatch, or simply want to reinforce — no problem.',
    accent: 'var(--color-gold)',
  },
];

function DifferentiatorRow({ d, index }: { d: typeof differentiators[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const reduced = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      className="group flex flex-col md:flex-row gap-6 md:gap-12 py-10 border-b border-[var(--color-border)] last:border-0"
      initial={{ opacity: 0, y: reduced ? 0 : 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.06, ease: 'easeOut' }}
    >
      {/* Number */}
      <div className="shrink-0 w-14">
        <span
          className="font-mono text-4xl font-black leading-none transition-all duration-500"
          style={{ color: inView ? d.accent : 'var(--color-border)', textShadow: inView ? `0 0 30px ${d.accent}40` : 'none' }}
        >
          {d.number}
        </span>
      </div>

      {/* Title */}
      <div className="md:w-72 shrink-0">
        <h3 className="text-h3 text-[var(--color-text)] group-hover:text-[var(--color-brand)] transition-colors duration-300 leading-tight">
          {d.title}
        </h3>
      </div>

      {/* Desc + accent line */}
      <div className="flex-1 relative">
        <div
          className="absolute left-0 top-0 bottom-0 w-px origin-top transition-transform duration-700 hidden md:block"
          style={{
            background: d.accent,
            opacity: 0.3,
            transform: inView ? 'scaleY(1)' : 'scaleY(0)',
          }}
        />
        <p className="md:pl-6 text-[var(--color-text-muted)] leading-relaxed text-base">
          {d.desc}
        </p>
      </div>
    </motion.div>
  );
}

export default function WhyStapleSection() {
  return (
    <section className="py-24 pb-16 bg-[var(--color-bg)]">
      <Container>
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="text-mono text-[var(--color-brand)] inline-flex items-center gap-2 mb-3">
              <span className="w-6 h-px bg-[var(--color-brand)]" />
              01 / 06 — Why Staple
            </span>
            <h2 className="text-h2 max-w-xl">
              Six things that make<br />
              <em className="text-[var(--color-brand)] not-italic">a real difference.</em>
            </h2>
          </div>
          <p className="text-[var(--color-text-muted)] max-w-sm text-sm leading-relaxed">
            Not marketing — these are deliberate design decisions that shape how the curriculum is built and delivered.
          </p>
        </div>

        {/* Rows */}
        <div>
          {differentiators.map((d, i) => (
            <DifferentiatorRow key={d.number} d={d} index={i} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 flex justify-center">
          <Link
            to="/course"
            className="inline-flex items-center gap-2 text-[var(--color-brand)] font-semibold hover:gap-4 transition-all duration-300 text-lg"
          >
            See the full curriculum <ArrowRight size={18} />
          </Link>
        </div>
      </Container>
    </section>
  );
}
