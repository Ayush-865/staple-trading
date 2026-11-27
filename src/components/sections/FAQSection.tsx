import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Accordion } from '@/components/ui/Accordion';
import { homeFaqs } from '@/content/faqs';
import { Link } from 'react-router';

export default function FAQSection() {
  return (
    <section className="py-16 bg-[var(--color-bg)]">
      <Container>
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <SectionHeading
              number="06 / 06"
              eyebrow="FAQ"
              title="Questions, answered honestly"
              subtitle="If your question isn't here, reach out — we'll give you a straight answer."
            />
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--color-brand)] text-white font-semibold text-sm hover:bg-[var(--color-brand-dark)] transition-colors"
            >
              Ask us directly
            </Link>
          </div>
          <Accordion items={homeFaqs} />
        </div>
      </Container>
    </section>
  );
}
