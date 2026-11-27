import AnimatedCursor from 'react-animated-cursor';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const CLICKABLES = [
  'a',
  'button',
  '[role="button"]',
  'label',
  'input',
  'select',
  'textarea',
  '[data-cursor-hover]',
  {
    target: '[data-cursor-drag]',
    outerSize: 56,
    outerAlpha: 0.14,
    outerScale: 1.2,
  },
];

export default function CustomCursor() {
  const reduced = useReducedMotion();

  if (reduced) return null;

  return (
    <AnimatedCursor
      innerSize={6}
      outerSize={28}
      color="124, 58, 237"
      innerScale={1.3}
      outerScale={1.8}
      outerAlpha={0.25}
      innerStyle={{ backgroundColor: 'var(--color-brand)' }}
      outerStyle={{
        backgroundColor: 'color-mix(in srgb, var(--color-brand) 25%, transparent)',
        border: '1px solid var(--color-brand)',
      }}
      trailingSpeed={8}
      clickables={CLICKABLES}
    />
  );
}
