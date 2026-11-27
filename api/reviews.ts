// Vercel serverless function: fetches Google Reviews via Places API (New)
// Deploy: Vercel automatically picks up api/*.ts as serverless functions

import type { VercelRequest, VercelResponse } from '@vercel/node';

interface PlacesReview {
  authorAttribution?: {
    displayName?: string;
    uri?: string;
    photoUri?: string;
  };
  rating?: number;
  text?: { text?: string };
  relativePublishTimeDescription?: string;
  publishTime?: string;
}

interface PlacesResponse {
  displayName?: { text?: string };
  rating?: number;
  userRatingCount?: number;
  reviews?: PlacesReview[];
  googleMapsUri?: string;
}

interface NormalizedReview {
  author: string;
  authorUrl: string;
  photoUrl: string;
  rating: number;
  text: string;
  relativeTime: string;
  publishTime: string;
}

interface NormalizedResponse {
  rating: number;
  total: number;
  reviews: NormalizedReview[];
  reviewsUrl: string;
  writeReviewUrl: string;
}

export default async function handler(
  _req: VercelRequest,
  res: VercelResponse,
): Promise<void> {
  const apiKey = process.env['GOOGLE_PLACES_API_KEY'];
  const placeId = process.env['GOOGLE_PLACE_ID'];

  if (!apiKey || !placeId) {
    res.status(503).json({
      error: 'Reviews API not configured. Set GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID.',
    });
    return;
  }

  try {
    const url = `https://places.googleapis.com/v1/places/${placeId}`;
    const response = await fetch(url, {
      headers: {
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask':
          'displayName,rating,userRatingCount,reviews,googleMapsUri',
      },
    });

    if (!response.ok) {
      throw new Error(`Places API returned ${response.status}`);
    }

    const data: PlacesResponse = await response.json();

    const reviews: NormalizedReview[] = (data.reviews ?? []).map((r) => ({
      author: r.authorAttribution?.displayName ?? 'Anonymous',
      authorUrl: r.authorAttribution?.uri ?? '',
      photoUrl: r.authorAttribution?.photoUri ?? '',
      rating: r.rating ?? 5,
      text: r.text?.text ?? '',
      relativeTime: r.relativePublishTimeDescription ?? '',
      publishTime: r.publishTime ?? '',
    }));

    const result: NormalizedResponse = {
      rating: data.rating ?? 0,
      total: data.userRatingCount ?? 0,
      reviews,
      reviewsUrl: `https://search.google.com/local/reviews?placeid=${placeId}`,
      writeReviewUrl: `https://search.google.com/local/writereview?placeid=${placeId}`,
    };

    // Cache for 24h, serve stale for 7 days while revalidating
    res.setHeader(
      'Cache-Control',
      'public, s-maxage=86400, stale-while-revalidate=604800',
    );
    res.status(200).json(result);
  } catch (err) {
    console.error('[reviews] Error fetching from Places API:', err);
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
}
