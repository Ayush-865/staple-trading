// ─────────────────────────────────────────────────────────────
// Site configuration — single source of truth for all env vars
// Every value has a sensible fallback from the brand brief.
// ─────────────────────────────────────────────────────────────

function env(key: string, fallback: string): string {
  const value = import.meta.env[key] as string | undefined;
  if (!value && import.meta.env.DEV) {
    console.warn(`[site config] Missing env var "${key}", using fallback: "${fallback}"`);
  }
  return value || fallback;
}

// ── Helpers ──────────────────────────────────────────────────

/** Format an E.164 phone into display: +919226441423 → +91 92264 41423 */
function formatPhone(e164: string): string {
  const digits = e164.replace(/\D/g, '');
  if (digits.startsWith('91') && digits.length === 12) {
    const local = digits.slice(2);
    return `+91 ${local.slice(0, 5)} ${local.slice(5)}`;
  }
  return e164;
}

/** Build a tel: link */
function telLink(e164: string): string {
  return `tel:${e164}`;
}

/** Build a WhatsApp link with prefilled message */
function waLink(number: string, message: string): string {
  const digits = number.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** Encode address for Maps fallback */
function mapsEmbed(address: string): string {
  return `https://maps.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}

function mapsUrl(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

/** Format INR amount: 30500 → ₹30,500 */
function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

// ── Values ───────────────────────────────────────────────────

const SITE_URL = env('VITE_SITE_URL', 'https://www.stapletrading.com');

const PHONE_PRIMARY = env('VITE_PHONE_NUMBER', '+919226441423');
const PHONE_SECONDARY = env('VITE_PHONE_NUMBER_SECONDARY', '');
const WHATSAPP_NUMBER = env('VITE_WHATSAPP_NUMBER', PHONE_PRIMARY);

const ADDRESS = env(
  'VITE_ADDRESS',
  'A3-109A, Vishwakarma Paradise, Phase-1, Ambadi Road, Vasai West, Vasai Road West, Palghar - 401202, Maharashtra, India',
);

const EMAIL_PRIMARY = env('VITE_CONTACT_EMAIL_PRIMARY', 'varunpandya@stapletrading.com');
const EMAIL_SECONDARY = env('VITE_CONTACT_EMAIL_SECONDARY', 'diptishah@stapletrading.com');

const GOOGLE_MAPS_EMBED = env('VITE_GOOGLE_MAPS_EMBED_URL', '') || mapsEmbed(ADDRESS);
const GOOGLE_MAPS_LINK = env('VITE_GOOGLE_MAPS_URL', '') || mapsUrl(ADDRESS);

const FORMSPREE_ID = env('VITE_FORMSPREE_FORM_ID', '');

const YOUTUBE_URL = env('VITE_YOUTUBE_CHANNEL_URL', '');
const INSTAGRAM_URL = env('VITE_INSTAGRAM_URL', '');
const LINKEDIN_URL = env('VITE_LINKEDIN_URL', '');

const GOOGLE_REVIEWS_URL = env('VITE_GOOGLE_REVIEWS_URL', '');

const COURSE_FEE = Number(env('VITE_COURSE_FEE_INR', '30500'));
const NEXT_BATCH_LABEL = env(
  'VITE_NEXT_BATCH_LABEL',
  'Next batch starts soon. Ask us for dates.',
);

const WA_MESSAGE = `Hi, I'm interested in the stock market course at Staple Trading Academy. Could you share details about the next batch?`;

// ── Exported config ──────────────────────────────────────────

export const siteConfig = {
  name: 'Staple Trading Academy',
  tagline: 'Gateway to Your Financial Opulence',
  url: SITE_URL,

  phone: {
    primary: PHONE_PRIMARY,
    primaryDisplay: formatPhone(PHONE_PRIMARY),
    primaryTel: telLink(PHONE_PRIMARY),
    secondary: PHONE_SECONDARY,
    secondaryDisplay: PHONE_SECONDARY ? formatPhone(PHONE_SECONDARY) : '',
    secondaryTel: PHONE_SECONDARY ? telLink(PHONE_SECONDARY) : '',
  },

  whatsapp: {
    number: WHATSAPP_NUMBER,
    link: waLink(WHATSAPP_NUMBER, WA_MESSAGE),
    message: WA_MESSAGE,
  },

  email: {
    primary: EMAIL_PRIMARY,
    secondary: EMAIL_SECONDARY,
  },

  address: {
    full: ADDRESS,
    lines: ADDRESS.split(',').map((s) => s.trim()),
  },

  maps: {
    embedUrl: GOOGLE_MAPS_EMBED,
    directionsUrl: GOOGLE_MAPS_LINK,
  },

  social: {
    youtube: YOUTUBE_URL,
    instagram: INSTAGRAM_URL,
    linkedin: LINKEDIN_URL,
  },

  formspreeId: FORMSPREE_ID,

  reviews: {
    url: GOOGLE_REVIEWS_URL,
  },

  course: {
    fee: COURSE_FEE,
    feeFormatted: formatINR(COURSE_FEE),
  },

  nextBatchLabel: NEXT_BATCH_LABEL,

  regulatory: `Staple Trading Academy is an education provider. We are not SEBI-registered. Our trainers are NSE-certified technical analysts. Nothing on this site is investment advice or a recommendation to buy or sell any security.`,

  legal: {
    entityName: 'Staple Trading Academy' as const,
    grievanceOfficer: 'Dipti Shah',
    grievanceTitle: 'Head of Finance',
    grievanceEmail: EMAIL_SECONDARY,
  },
} as const;

export { formatINR, formatPhone };
