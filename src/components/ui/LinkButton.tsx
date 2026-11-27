import { Link, type LinkProps } from 'react-router';
import { buttonVariants } from './Button';
import { cn } from '@/lib/utils';
import { type VariantProps } from 'class-variance-authority';

type LinkButtonProps = LinkProps & VariantProps<typeof buttonVariants> & { className?: string };

export function LinkButton({ variant, size, className, ...props }: LinkButtonProps) {
  return (
    <Link
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

type ExternalLinkButtonProps = React.ComponentProps<'a'> & VariantProps<typeof buttonVariants>;

export function ExternalLinkButton({ variant, size, className, ...props }: ExternalLinkButtonProps) {
  return (
    <a
      className={cn(buttonVariants({ variant, size }), className)}
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    />
  );
}
