import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';

const items = [
  'NSE-certified trainers',
  'Live + recorded sessions',
  '₹50,000 virtual practice capital',
  'Small batch sizes',
  'Zerodha Kite platform',
  '8-week comprehensive program',
  'Vasai West · Maharashtra',
  'Google rating 4.9 ★',
];

export default function MarqueeStrip() {
  const reduced = useReducedMotion();
  const doubled = [...items, ...items];

  return (
    <div className="border-y border-[var(--color-border)] bg-[var(--color-surface)] overflow-hidden py-3 select-none">
      <div
        className={cn(
          'flex items-center gap-8',
          !reduced && 'animate-marquee-left w-max',
        )}
      >
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center gap-4 whitespace-nowrap text-mono text-[var(--color-text-muted)] shrink-0">
            {item}
            <span className="text-[var(--color-brand)] text-lg" aria-hidden="true">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
