import { Link } from 'react-router';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { siteConfig } from '@/config/site';
import { trackEvent } from '@/lib/analytics';

export default function FinalCTA() {
  return (
    <section className="py-32 bg-[var(--color-brand)] relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" aria-hidden="true">
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
          {Array.from({ length: 10 }, (_, i) => (
            <line key={i} x1={i * 10} y1="0" x2={i * 10} y2="100" stroke="white" strokeWidth="0.5" />
          ))}
          {Array.from({ length: 10 }, (_, i) => (
            <line key={i} x1="0" y1={i * 10} x2="100" y2={i * 10} stroke="white" strokeWidth="0.5" />
          ))}
        </svg>
      </div>

      <Container className="relative text-center flex flex-col items-center gap-6">
        <span className="font-mono text-sm text-white/70 tracking-widest uppercase">Start here</span>
        <h2 className="text-h1 text-white max-w-2xl">
          Make your next trade a decision, not a guess.
        </h2>
        <p className="text-white/80 max-w-lg text-lg">
          Seats are limited each batch. Reach out today to check the next available batch.
        </p>
        <p className="text-xs text-white/60 font-mono max-w-xl">
          {siteConfig.regulatory}
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white text-[var(--color-brand)] font-bold text-lg hover:scale-105 transition-transform"
            onClick={() => trackEvent('click_cta_final')}
          >
            Reserve a seat <ArrowRight size={20} />
          </Link>
          <a
            href={siteConfig.whatsapp.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white/10 text-white font-semibold text-lg hover:bg-white/20 transition-colors border border-white/20"
            onClick={() => trackEvent('click_whatsapp_final')}
          >
            <MessageCircle size={20} />
            Talk to Varun's team
          </a>
        </div>
      </Container>
    </section>
  );
}
