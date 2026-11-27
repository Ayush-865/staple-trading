import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

type CursorTarget = 'default' | 'hover' | 'drag';

export default function CustomCursor() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [target, setTarget] = useState<CursorTarget>('default');
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 500, damping: 35 });
  const springY = useSpring(y, { stiffness: 500, damping: 35 });

  useEffect(() => {
    if (reduced) return;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') {
        setVisible(false);
        return;
      }

      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);

      const element = event.target instanceof Element ? event.target : null;
      if (element?.closest('[data-cursor-drag]')) {
        setTarget('drag');
      } else if (element?.closest('a, button, [role="button"], label, input, select, textarea, [data-cursor-hover]')) {
        setTarget('hover');
      } else {
        setTarget('default');
      }
    };

    const handlePointerLeave = () => setVisible(false);

    window.addEventListener('pointermove', handlePointerMove);
    document.documentElement.addEventListener('pointerleave', handlePointerLeave);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [reduced, x, y]);

  if (reduced) return null;

  const outerSize = target === 'drag' ? 56 : target === 'hover' ? 50 : 28;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[100] -translate-x-1/2 -translate-y-1/2 rounded-full border"
        style={{
          left: springX,
          top: springY,
          backgroundColor: 'color-mix(in srgb, var(--color-brand) 25%, transparent)',
          borderColor: 'var(--color-brand)',
          opacity: visible ? target === 'drag' ? 0.14 : 0.25 : 0,
        }}
        animate={{ width: outerSize, height: outerSize }}
        transition={{ duration: 0.2 }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[101] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          left: x,
          top: y,
          width: 8,
          height: 8,
          backgroundColor: 'var(--color-brand)',
          opacity: visible ? 1 : 0,
        }}
      />
    </>
  );
}
