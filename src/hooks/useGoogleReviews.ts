import { useEffect, useState } from 'react';
import { fallbackRating, fallbackReviews, fallbackTotal } from '@/content/reviews.fallback';
import { siteConfig } from '@/config/site';

export interface Review {
  author: string;
  authorUrl?: string;
  photoUrl?: string;
  rating: number;
  text: string;
  relativeTime: string;
  publishTime?: string;
}

export interface ReviewsData {
  rating: number;
  total: number;
  reviews: Review[];
  reviewsUrl: string;
  writeReviewUrl: string;
}

const FALLBACK: ReviewsData = {
  rating: fallbackRating,
  total: fallbackTotal,
  reviews: fallbackReviews.map((r) => ({
    ...r,
    authorUrl: undefined,
    photoUrl: undefined,
    publishTime: undefined,
  })),
  reviewsUrl: siteConfig.reviews.url || '#',
  writeReviewUrl: '#',
};

export function useGoogleReviews() {
  const [data, setData] = useState<ReviewsData>(FALLBACK);
  const [loading, setLoading] = useState(!import.meta.env.DEV);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (import.meta.env.DEV) return;

    let cancelled = false;

    async function fetchReviews() {
      try {
        const res = await fetch('/api/reviews');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        if (!res.headers.get('content-type')?.includes('application/json')) {
          throw new Error('Reviews API returned a non-JSON response');
        }
        const json = (await res.json()) as ReviewsData;
        if (!cancelled) {
          setData(json);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          console.warn('[reviews] API unavailable, using fallback:', err);
          setError(err instanceof Error ? err.message : 'Failed to load reviews');
          setData(FALLBACK);
          setLoading(false);
        }
      }
    }

    fetchReviews();
    return () => { cancelled = true; };
  }, []);

  return { data, loading, error };
}
