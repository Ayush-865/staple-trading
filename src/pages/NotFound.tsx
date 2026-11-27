import { motion } from 'motion/react';
import { Link } from 'react-router';
import { ArrowLeft, TrendingDown } from 'lucide-react';
import { Container } from '@/components/ui/Container';

export default function NotFound() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <title>404 · Page Not Found · Staple Trading Academy</title>
      <section className="min-h-screen flex items-center pt-20 bg-[var(--color-bg)]">
        <Container className="text-center flex flex-col items-center gap-6 py-20">
          {/* SVG visual */}
          <div className="w-48 h-48 relative mb-4">
            <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
              <path
                d="M 20 100 L 60 60 L 90 80 L 130 30 L 160 70 L 180 50"
                stroke="var(--color-chart-red)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {[40, 80, 120, 160].map((x) => (
                <line key={x} x1={x} y1="20" x2={x} y2="180" stroke="currentColor" strokeOpacity="0.05" strokeWidth="1" />
              ))}
              {[40, 80, 120, 160].map((y) => (
                <line key={y} x1="20" y1={y} x2="180" y2={y} stroke="currentColor" strokeOpacity="0.05" strokeWidth="1" />
              ))}
              <text x="100" y="130" textAnchor="middle" fontFamily="sans-serif" fontWeight="900" fontSize="48" fill="var(--color-chart-red)" fillOpacity="0.15">404</text>
            </svg>
          </div>

          <TrendingDown size={40} className="text-[var(--color-chart-red)]" />
          <h1 className="text-h1">Page not found</h1>
          <p className="text-[var(--color-text-muted)] max-w-sm text-lg">
            This one went below the support level. Let's get you back to the right chart.
          </p>
          <div className="flex gap-3 flex-wrap justify-center">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--color-brand)] text-white font-semibold hover:bg-[var(--color-brand-dark)] transition-colors"
            >
              <ArrowLeft size={16} />
              Back to home
            </Link>
            <Link
              to="/course"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[var(--color-border)] font-semibold hover:bg-[var(--color-surface)] transition-colors"
            >
              See the course
            </Link>
          </div>
        </Container>
      </section>
    </motion.div>
  );
}
