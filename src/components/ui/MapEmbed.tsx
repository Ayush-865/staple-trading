import { useRef, useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface MapEmbedProps {
  src: string;
  title: string;
  className?: string;
}

export default function MapEmbed({ src, title, className }: MapEmbedProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={cn('relative bg-[var(--color-surface-alt)]', className)}>
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-6 h-6 border-2 border-[var(--color-brand)] border-t-transparent rounded-full animate-spin" />
        </div>
      )}
      {inView && (
        <iframe
          src={src}
          title={title}
          loading="lazy"
          width="100%"
          height="100%"
          className={cn(
            'w-full h-full border-0 transition-opacity duration-500 dark:[filter:invert(0.9)_hue-rotate(180deg)]',
            loaded ? 'opacity-100' : 'opacity-0',
          )}
          onLoad={() => setLoaded(true)}
          referrerPolicy="no-referrer-when-downgrade"
        />
      )}
    </div>
  );
}
