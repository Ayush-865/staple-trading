import React from 'react';
import { useGoogleReviews } from '@/hooks/useGoogleReviews';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Avatar } from '@/components/ui/Avatar';
import { StarRating } from '@/components/ui/StarRating';
import { CountUp } from '@/components/ui/CountUp';
import { ExternalLink } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface ReviewShape {
  author: string;
  rating: number;
  text: string;
  relativeTime: string;
  photoUrl?: string;
  authorUrl?: string;
}

function GoogleBadge() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-label="Google review" role="img">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  );
}

function ReviewCard({ review }: { review: ReviewShape }) {
  const [expanded, setExpanded] = React.useState(false);
  const shouldClamp = review.text.length > 160;
  const displayText = shouldClamp && !expanded ? `${review.text.slice(0, 160)}…` : review.text;

  const CardInner = (
    <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-5 w-72 shrink-0 hover:border-[var(--color-brand)]/30 hover:shadow-lg hover:shadow-[var(--color-brand)]/5 transition-all duration-300 cursor-default">
      {/* Header */}
      <div className="flex items-start gap-3 mb-3">
        <Avatar name={review.author} src={review.photoUrl} size="sm" />
        <div className="flex-1 min-w-0">
          {review.authorUrl ? (
            <a
              href={review.authorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-sm truncate block hover:text-[var(--color-brand)] transition-colors"
              tabIndex={-1}
            >
              {review.author}
            </a>
          ) : (
            <p className="font-semibold text-sm truncate">{review.author}</p>
          )}
          <p className="text-xs text-[var(--color-text-muted)]">{review.relativeTime}</p>
        </div>
        <GoogleBadge />
      </div>

      {/* Stars */}
      <StarRating rating={review.rating} size={13} className="mb-3" />

      {/* Text */}
      <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">
        {displayText}
      </p>
      {shouldClamp && (
        <button
          onClick={(e) => { e.stopPropagation(); setExpanded(!expanded); }}
          className="text-xs text-[var(--color-brand)] mt-1.5 hover:underline"
        >
          {expanded ? 'Read less' : 'Read more'}
        </button>
      )}
    </div>
  );

  return CardInner;
}

function SkeletonCard() {
  return (
    <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-5 w-72 shrink-0 animate-pulse">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-8 h-8 rounded-full bg-[var(--color-border)]" />
        <div className="flex-1 space-y-1">
          <div className="h-3 w-24 bg-[var(--color-border)] rounded" />
          <div className="h-2.5 w-16 bg-[var(--color-border)] rounded" />
        </div>
      </div>
      <div className="space-y-1.5">
        <div className="h-2.5 w-full bg-[var(--color-border)] rounded" />
        <div className="h-2.5 w-5/6 bg-[var(--color-border)] rounded" />
        <div className="h-2.5 w-4/6 bg-[var(--color-border)] rounded" />
      </div>
    </div>
  );
}

function MarqueeRow({
  reviews,
  direction = 'left',
}: {
  reviews: ReviewShape[];
  direction?: 'left' | 'right';
}) {
  // Duplicate for seamless loop
  const doubled = [...reviews, ...reviews];
  return (
    <div
      className={`reviews-marquee-row flex gap-4 ${
        direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'
      } w-max`}
      style={{ willChange: 'transform' }}
    >
      {doubled.map((review, i) => (
        <ReviewCard key={`${review.author}-${i}`} review={review} />
      ))}
    </div>
  );
}

export default function ReviewsSection() {
  const { data, loading } = useGoogleReviews();
  const reduced = useReducedMotion();

  const reviews = data.reviews.length > 0 ? data.reviews : [];

  // Split into two rows, offset by half for visual interest
  const half = Math.ceil(reviews.length / 2);
  const row1 = reviews.slice(0, half);
  const row2 = reviews.slice(half);

  // Ensure rows have enough items (at least 4 each) by cycling
  const padRow = (arr: ReviewShape[], target: number): ReviewShape[] => {
    if (arr.length === 0) return arr;
    const result = [...arr];
    while (result.length < target) result.push(...arr);
    return result.slice(0, target);
  };

  const r1 = padRow(row1, Math.max(row1.length, 5));
  const r2 = padRow(row2.length > 0 ? row2 : row1, Math.max(row2.length || row1.length, 5));

  return (
    <section className="py-16 bg-[var(--color-bg)] overflow-hidden">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeading
            number="05 / 06"
            eyebrow="Student reviews"
            title="What students say"
          />
          {/* Rating summary */}
          <div className="flex items-center gap-5">
            <div className="text-right">
              <p className="text-5xl font-bold font-mono text-[var(--color-gold)]">
                <CountUp end={data.rating} decimals={1} />
              </p>
              <StarRating rating={data.rating} className="justify-end mt-1" />
              <p className="text-xs text-[var(--color-text-muted)] mt-1">
                Based on {data.total} Google reviews
              </p>
            </div>
          </div>
        </div>
      </Container>

      {/* Two marquee rows */}
      <div className="relative space-y-4" data-cursor-drag>
        {/* Fade edges */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10"
          style={{ background: 'linear-gradient(to right, var(--color-bg), transparent)' }}
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10"
          style={{ background: 'linear-gradient(to left, var(--color-bg), transparent)' }}
        />

        {loading ? (
          <div className="flex gap-4 overflow-hidden px-6">
            {Array.from({ length: 5 }, (_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : reduced ? (
          /* Static fallback */
          <div className="overflow-x-auto pb-4 px-6">
            <div className="flex gap-4 w-max">
              {reviews.map((review, i) => (
                <ReviewCard key={`${review.author}-${i}`} review={review} />
              ))}
            </div>
          </div>
        ) : (
          <>
            {/* Row 1 — left */}
            <div className="overflow-hidden px-6">
              <MarqueeRow reviews={r1} direction="left" />
            </div>
            {/* Row 2 — right */}
            <div className="overflow-hidden px-6">
              <MarqueeRow reviews={r2} direction="right" />
            </div>
          </>
        )}
      </div>

      {/* CTAs */}
      <Container className="mt-6 flex flex-wrap gap-4">
        {data.reviewsUrl && data.reviewsUrl !== '#' && (
          <a
            href={data.reviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-[var(--color-brand)] hover:underline"
            onClick={() => trackEvent('click_read_all_reviews')}
          >
            Read all {data.total} reviews on Google <ExternalLink size={14} />
          </a>
        )}
        {data.writeReviewUrl && data.writeReviewUrl !== '#' && (
          <a
            href={data.writeReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
            onClick={() => trackEvent('click_write_review')}
          >
            Write a review <ExternalLink size={14} />
          </a>
        )}
      </Container>
    </section>
  );
}
