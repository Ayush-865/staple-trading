import { cn } from '@/lib/utils';
import { type ComponentProps } from 'react';

interface SectionHeadingProps extends ComponentProps<'div'> {
  eyebrow?: string;
  number?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  eyebrow,
  number,
  title,
  subtitle,
  align = 'left',
  className,
  ...props
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-3',
        align === 'center' && 'items-center text-center',
        className,
      )}
      {...props}
    >
      {(eyebrow || number) && (
        <div className="flex items-center gap-3">
          {number && (
            <span className="text-mono text-[var(--color-brand)]">{number}</span>
          )}
          {eyebrow && (
            <span className="text-mono text-[var(--color-text-muted)]">{eyebrow}</span>
          )}
        </div>
      )}
      <h2 className="text-h2 text-[var(--color-text)]">{title}</h2>
      {subtitle && (
        <p className="text-[var(--color-text-muted)] max-w-2xl leading-relaxed text-base md:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
