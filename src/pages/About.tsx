import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Avatar } from '@/components/ui/Avatar';
import { team } from '@/content/team';
import { principles, mission, vision } from '@/content/principles';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';

function PrincipleRow({ principle, index }: {
  principle: (typeof principles)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const reduced = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: reduced ? 0 : 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.06, ease: 'easeOut' }}
      className="group flex flex-col md:flex-row gap-6 md:gap-12 py-10 border-b border-[var(--color-border)] last:border-0"
    >
      <div className="shrink-0 w-14">
        <span
          className="font-mono text-4xl font-black leading-none transition-colors duration-500"
          style={{ color: inView ? 'var(--color-brand)' : 'var(--color-border)' }}
        >
          {String(principle.number).padStart(2, '0')}
        </span>
      </div>
      <div className="md:w-72 shrink-0">
        <h3 className="text-h3 text-[var(--color-text)] group-hover:text-[var(--color-brand)] transition-colors duration-300 leading-tight">
          {principle.title}
        </h3>
      </div>
      <div className="flex-1 relative">
        <div
          className="absolute left-0 top-0 bottom-0 w-px origin-top transition-transform duration-700 hidden md:block"
          style={{
            background: 'var(--color-brand)',
            opacity: 0.3,
            transform: inView ? 'scaleY(1)' : 'scaleY(0)',
          }}
        />
        <p className="md:pl-6 text-[var(--color-text-muted)] leading-relaxed text-base">
          {principle.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <title>About · Staple Trading Academy</title>
      <meta
        name="description"
        content="Meet the team behind Staple Trading Academy, our teaching philosophy, and why we believe market literacy should be ordinary."
      />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-[var(--color-bg)]">
        <Container>
          <div className="max-w-3xl">
            <span className="text-mono text-[var(--color-brand)]">Who we are</span>
            <h1 className="text-h1 mt-3 mb-6">
              We exist to dismantle one myth:
              <br />
              <em className="italic text-[var(--color-brand)]">
                that the market is gambling.
              </em>
            </h1>
            <p className="text-[var(--color-text-muted)] text-lg leading-relaxed">
              Staple Trading Academy was founded to give beginners a structured, honest path into the market — not tips, not promises, not hype. 
              A system. A set of skills. And the confidence that comes from genuine preparation.
            </p>
          </div>
        </Container>
      </section>

      {/* Mission + Vision */}
      <section className="py-20 bg-[var(--color-surface)]">
        <Container>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-[var(--color-bg)] border border-[var(--color-border)] rounded-2xl p-8">
              <span className="text-mono text-[var(--color-brand)] mb-3 block">Mission</span>
              <p className="text-h3 text-[var(--color-text)]">{mission}</p>
            </div>
            <div className="bg-[var(--color-brand)] rounded-2xl p-8">
              <span className="text-mono text-white/70 mb-3 block">Vision</span>
              <p className="text-h3 text-white">{vision}</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Principles */}
      <section className="py-24 bg-[var(--color-bg)]">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <span className="text-mono text-[var(--color-brand)] inline-flex items-center gap-2 mb-3">
                <span className="w-6 h-px bg-[var(--color-brand)]" />
                How we teach
              </span>
              <h2 className="text-h2 max-w-xl">
                Our five principles
              </h2>
            </div>
            <p className="text-[var(--color-text-muted)] max-w-sm text-sm leading-relaxed">
              These aren't values written on a wall. They're design decisions that shape how the curriculum is built.
            </p>
          </div>
          <div>
            {principles.map((principle, index) => (
              <PrincipleRow key={principle.number} principle={principle} index={index} />
            ))}
          </div>
        </Container>
      </section>

      {/* Team */}
      <section className="py-20 bg-[var(--color-surface)]">
        <Container>
          <SectionHeading
            eyebrow="The team"
            title="Meet the people behind the course"
            className="mb-12"
          />
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="flex flex-col"
              >
                <div className="aspect-square bg-surface-alt rounded-2xl mb-5 p-6 flex items-center justify-center overflow-hidden">
                  {member.photo ? (
                    <img src={member.photo} alt={member.name} className="w-full h-full object-cover rounded-xl" />
                  ) : (
                    <Avatar name={member.name} size="lg" className="w-24! h-24! text-2xl" />
                  )}
                </div>
                <h3 className="font-semibold text-xl text-[var(--color-text)] mb-1">{member.name}</h3>
                <p className="text-[var(--color-brand)] text-sm font-semibold mb-3">{member.role}</p>
                <p className="text-sm text-[var(--color-text-muted)] leading-relaxed mb-3">{member.bio}</p>
                {member.certifications?.map((cert) => (
                  <span key={cert} className="inline-block text-xs font-mono bg-[var(--color-surface-alt)] border border-[var(--color-border)] rounded px-2 py-0.5 text-[var(--color-text-muted)] mr-2 mb-2">
                    {cert}
                  </span>
                ))}
                {member.registrationNo && (
                  <p className="text-xs text-[var(--color-text-muted)] font-mono">
                    Reg. {member.registrationNo}
                  </p>
                )}
                {member.email && (
                  <a href={`mailto:${member.email}`} className="text-xs text-[var(--color-brand)] mt-2 hover:underline">
                    {member.email}
                  </a>
                )}
                {member.quote && (
                  <blockquote className="mt-4 text-sm italic text-[var(--color-text-muted)] border-l-2 border-[var(--color-brand)] pl-3">
                    "{member.quote}"
                  </blockquote>
                )}
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[var(--color-bg)]">
        <Container className="text-center flex flex-col items-center gap-6">
          <h2 className="text-h2">Ready to learn with us?</h2>
          <p className="text-[var(--color-text-muted)] max-w-lg">Start with the course — 8 weeks that change how you see the market.</p>
          <div className="flex gap-4 flex-wrap justify-center">
            <Link to="/course" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--color-brand)] text-white font-semibold hover:bg-[var(--color-brand-dark)] transition-colors">
              See the course <ArrowRight size={16} />
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[var(--color-border)] font-semibold hover:bg-[var(--color-surface)] transition-colors">
              Get in touch
            </Link>
          </div>
        </Container>
      </section>
    </motion.div>
  );
}
