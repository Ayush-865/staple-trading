import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';

interface CountUpProps {
  end: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
  grouping?: boolean;
  startOnMount?: boolean;
}

export function CountUp({
  end,
  decimals = 0,
  suffix = '',
  prefix = '',
  duration = 2,
  className,
  grouping = false,
  startOnMount = false,
}: CountUpProps) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!ref.current) return;
    let started = false;
    let animationFrame = 0;
    let observer: IntersectionObserver | undefined;

    const start = () => {
      if (started) return;
      started = true;

      if (reduced) {
        setValue(end);
        return;
      }

      const startTime = performance.now();
      const totalDuration = duration * 1000;

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / totalDuration, 1);
        const eased = 1 - Math.pow(2, -10 * progress);
        setValue(eased * end);
        if (progress < 1) animationFrame = requestAnimationFrame(tick);
        else setValue(end);
      };

      animationFrame = requestAnimationFrame(tick);
    };

    if (startOnMount) {
      start();
    } else {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry?.isIntersecting) return;
          observer?.disconnect();
          start();
        },
        { threshold: 0.3 },
      );
      observer.observe(ref.current);
    }

    return () => {
      observer?.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, [end, duration, reduced, startOnMount]);

  const display = new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping: grouping,
  }).format(value);

  return (
    <span ref={ref} className={cn('tabular-nums', className)}>
      {prefix}{display}{suffix}
    </span>
  );
}
