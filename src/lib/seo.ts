import { siteConfig } from '@/config/site';

interface JsonLdBase {
  '@context': string;
  '@type': string;
}

export function buildOrganizationJsonLd(): JsonLdBase & Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: siteConfig.name,
    url: siteConfig.url,
    telephone: siteConfig.phone.primary,
    email: siteConfig.email.primary,
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.address.lines.slice(0, -2).join(', '),
      addressLocality: 'Vasai West',
      addressRegion: 'Maharashtra',
      postalCode: '401202',
      addressCountry: 'IN',
    },
    description:
      'Stock market training academy offering a beginner-friendly 8-week course covering technical analysis, fundamental analysis and risk management.',
  };
}

export function buildCourseJsonLd(): JsonLdBase & Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: 'Investing & Trading in the Stock Market for Beginners',
    description:
      '2-month comprehensive program covering 8 modules from stock market basics to introduction to futures and options, with live market practice.',
    provider: {
      '@type': 'EducationalOrganization',
      name: siteConfig.name,
      url: siteConfig.url,
    },
    offers: {
      '@type': 'Offer',
      price: siteConfig.course.fee,
      priceCurrency: 'INR',
      availability: 'https://schema.org/LimitedAvailability',
    },
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'Blended',
      duration: 'P8W',
    },
  };
}

export function jsonLdScript(data: Record<string, unknown>): string {
  return JSON.stringify(data);
}
