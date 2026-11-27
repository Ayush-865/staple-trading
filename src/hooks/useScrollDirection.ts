import { useEffect, useState } from 'react';

type Direction = 'up' | 'down';

/** Detects scroll direction with a configurable threshold */
export function useScrollDirection(threshold = 10): Direction {
  const [direction, setDirection] = useState<Direction>('up');

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentY = window.scrollY;
          if (Math.abs(currentY - lastY) >= threshold) {
            setDirection(currentY > lastY ? 'down' : 'up');
            lastY = currentY;
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return direction;
}
