import { type VariantProps, cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { type ComponentProps } from 'react';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none',
  {
    variants: {
      variant: {
        primary:
          'bg-[var(--color-brand)] text-white hover:bg-[var(--color-brand-dark)] focus-visible:outline-[var(--color-brand)]',
        secondary:
          'bg-[var(--color-surface-alt)] text-[var(--color-text)] hover:bg-[var(--color-border)] focus-visible:outline-[var(--color-brand)]',
        outline:
          'border border-[var(--color-border)] text-[var(--color-text)] hover:bg-[var(--color-surface-alt)] focus-visible:outline-[var(--color-brand)]',
        ghost:
          'text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface-alt)] focus-visible:outline-[var(--color-brand)]',
        brand:
          'bg-[var(--color-brand)] text-white hover:scale-105 hover:shadow-lg hover:shadow-[var(--color-brand)]/30 focus-visible:outline-[var(--color-brand)] active:scale-100',
        emerald:
          'bg-[var(--color-emerald)] text-[#050B0D] hover:opacity-90 focus-visible:outline-[var(--color-emerald)]',
      },
      size: {
        sm: 'text-sm px-3 py-1.5 rounded-lg',
        md: 'text-sm px-4 py-2.5 rounded-xl',
        lg: 'text-base px-6 py-3 rounded-xl',
        xl: 'text-lg px-8 py-4 rounded-2xl',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);

export interface ButtonProps
  extends ComponentProps<'button'>,
    VariantProps<typeof buttonVariants> {}

export function Button({ variant, size, className, ...props }: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { buttonVariants };
