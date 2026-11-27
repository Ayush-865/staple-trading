import { cn } from '@/lib/utils';
import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  max?: number;
  size?: number;
  className?: string;
}

export function StarRating({ rating, max = 5, size = 16, className }: StarRatingProps) {
  return (
    <div className={cn('flex items-center gap-0.5', className)} aria-label={`${rating} out of ${max} stars`}>
      {Array.from({ length: max }, (_, i) => {
        const filled = i < Math.floor(rating);
        const partial = !filled && i < rating;
        return (
          <span key={i} className="relative">
            <Star
              size={size}
              className="text-[var(--color-border)]"
              fill="currentColor"
            />
            <span
              className="absolute inset-0 overflow-hidden text-[var(--color-gold)]"
              style={{ width: filled ? '100%' : partial ? `${(rating % 1) * 100}%` : '0%' }}
            >
              <Star size={size} fill="currentColor" />
            </span>
          </span>
        );
      })}
    </div>
  );
}
