/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_URL: string;
  readonly VITE_PHONE_NUMBER: string;
  readonly VITE_PHONE_NUMBER_SECONDARY: string;
  readonly VITE_WHATSAPP_NUMBER: string;
  readonly VITE_ADDRESS: string;
  readonly VITE_GOOGLE_MAPS_EMBED_URL: string;
  readonly VITE_GOOGLE_MAPS_URL: string;
  readonly VITE_CONTACT_EMAIL_PRIMARY: string;
  readonly VITE_CONTACT_EMAIL_SECONDARY: string;
  readonly VITE_FORMSPREE_FORM_ID: string;
  readonly VITE_YOUTUBE_CHANNEL_URL: string;
  readonly VITE_INSTAGRAM_URL: string;
  readonly VITE_LINKEDIN_URL: string;
  readonly VITE_GOOGLE_REVIEWS_URL: string;
  readonly VITE_COURSE_FEE_INR: string;
  readonly VITE_NEXT_BATCH_LABEL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
