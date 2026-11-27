import { motion } from 'motion/react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Avatar } from '@/components/ui/Avatar';
import { team } from '@/content/team';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';

export default function MentorsSection() {
  const reduced = useReducedMotion();

  return (
    <section className="pt-8 pb-16 bg-[var(--color-bg)]">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <SectionHeading
            number="04 / 06"
            eyebrow="The team"
            title="Your mentors"
          />
          <Link
            to="/about"
            className="inline-flex items-center gap-2 text-[var(--color-brand)] font-semibold hover:gap-3 transition-all shrink-0"
          >
            Full team story <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map((member, i) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: reduced ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6 text-center"
            >
              <div className="flex flex-col items-center mb-5">
                <Avatar
                  name={member.name}
                  src={member.photo}
                  size="lg"
                  className="!w-36 !h-36 mb-5 ring-4 ring-[var(--color-surface-alt)]"
                />
                <div>
                  <h3 className="font-semibold text-[var(--color-text)]">{member.name}</h3>
                  <p className="text-sm text-[var(--color-brand)]">{member.role}</p>
                </div>
              </div>
              <p className="text-sm text-[var(--color-text-muted)] leading-relaxed mb-3">{member.bio}</p>
              {member.certifications && (
                <div className="flex flex-wrap justify-center gap-2">
                  {member.certifications.map((cert) => (
                    <span key={cert} className="inline-block text-xs font-mono bg-[var(--color-surface-alt)] border border-[var(--color-border)] rounded px-2 py-0.5 text-[var(--color-text-muted)]">
                      {cert}
                    </span>
                  ))}
                </div>
              )}
              {member.registrationNo && (
                <p className="text-xs text-[var(--color-text-muted)] mt-2 font-mono">
                  Reg. {member.registrationNo}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
