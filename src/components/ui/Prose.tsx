import { cn } from '@/lib/utils';

interface ProseProps {
  children: React.ReactNode;
  className?: string;
}

export function Prose({ children, className }: ProseProps) {
  return (
    <div
      className={cn(
        'prose prose-neutral max-w-none',
        '[&_h2]:text-h3 [&_h2]:mt-8 [&_h2]:mb-4 [&_h2]:text-[var(--color-text)]',
        '[&_h3]:font-semibold [&_h3]:mt-6 [&_h3]:mb-3 [&_h3]:text-[var(--color-text)]',
        '[&_p]:text-[var(--color-text-muted)] [&_p]:leading-relaxed [&_p]:mb-4',
        '[&_ul]:text-[var(--color-text-muted)] [&_ul]:space-y-1 [&_ul]:mb-4',
        '[&_li]:leading-relaxed',
        '[&_a]:text-[var(--color-brand)] [&_a]:underline',
        '[&_strong]:text-[var(--color-text)] [&_strong]:font-semibold',
        className,
      )}
    >
      {children}
    </div>
  );
}
