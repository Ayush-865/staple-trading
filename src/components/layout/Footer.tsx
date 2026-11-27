import { Link } from 'react-router';
import { Phone, Mail, MapPin, ExternalLink } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { trackEvent } from '@/lib/analytics';
import { copyToClipboard, splitAddress } from '@/lib/utils';
import { toast } from 'sonner';
import MapEmbed from '@/components/ui/MapEmbed';

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.97C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.97C5.12 20 12 20 12 20s6.88 0 8.59-.45a2.78 2.78 0 0 0 1.95-1.97A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" /><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
    </svg>
  );
}

export default function Footer() {
  const copy = async (text: string, label: string) => {
    const ok = await copyToClipboard(text);
    if (ok) toast.success(`${label} copied`);
  };

  const addressLines = splitAddress(siteConfig.address.full);

  return (
    <footer className="bg-[var(--color-surface)] border-t border-[var(--color-border)] pb-[calc(2rem+env(safe-area-inset-bottom))]">
      <div className="max-w-7xl mx-auto px-6 py-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="lg:col-span-1">
          <Link to="/" className="inline-flex items-center gap-2 mb-4">
            <svg width="36" height="36" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <rect width="32" height="32" rx="8" fill="var(--color-brand)" />
              <text x="16" y="22" textAnchor="middle" fontFamily="serif" fontSize="18" fontWeight="700" fill="white">₹</text>
            </svg>
            <span className="font-serif text-lg font-semibold leading-tight">
              Staple<br />
              <span className="text-[var(--color-brand)]">Trading Academy</span>
            </span>
          </Link>
          <p className="text-sm text-[var(--color-text-muted)] leading-relaxed max-w-xs">
            {siteConfig.tagline}
          </p>

          {/* Social */}
          {(siteConfig.social.instagram || siteConfig.social.linkedin || siteConfig.social.youtube) && (
            <div className="flex gap-3 mt-4">
              {siteConfig.social.instagram && (
                <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="p-2 rounded-lg bg-[var(--color-surface-alt)] hover:bg-[var(--color-brand)]/10 transition-colors" onClick={() => trackEvent('click_social_instagram')}>
                  <InstagramIcon />
                </a>
              )}
              {siteConfig.social.linkedin && (
                <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-2 rounded-lg bg-[var(--color-surface-alt)] hover:bg-[var(--color-brand)]/10 transition-colors" onClick={() => trackEvent('click_social_linkedin')}>
                  <LinkedinIcon />
                </a>
              )}
              {siteConfig.social.youtube && (
                <a href={siteConfig.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="p-2 rounded-lg bg-[var(--color-surface-alt)] hover:bg-[var(--color-brand)]/10 transition-colors" onClick={() => trackEvent('click_social_youtube')}>
                  <YoutubeIcon />
                </a>
              )}
            </div>
          )}
        </div>

        {/* Explore + Legal */}
        <div>
          <h3 className="text-mono text-[var(--color-text-muted)] mb-4">Explore</h3>
          <ul className="space-y-2 text-sm">
            {[
              { label: 'Home', to: '/' },
              { label: 'Course', to: '/course' },
              { label: 'About', to: '/about' },
              { label: 'Contact', to: '/contact' },
            ].map(({ label, to }) => (
              <li key={to}>
                <Link to={to} className="text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <h3 className="text-mono text-[var(--color-text-muted)] mt-6 mb-4">Legal</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/terms-and-conditions" className="text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors">
                Terms & Conditions
              </Link>
            </li>
            <li>
              <Link to="/privacy-policy" className="text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-mono text-[var(--color-text-muted)] mb-4">Contact</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <button
                onClick={() => { void copy(siteConfig.phone.primaryDisplay, 'Phone'); trackEvent('click_copy_phone'); }}
                className="flex items-start gap-2 text-[var(--color-text-muted)] hover:text-[var(--color-brand)] transition-colors text-left"
              >
                <Phone size={15} className="mt-0.5 shrink-0" />
                <span>
                  <a href={siteConfig.phone.primaryTel} className="hover:underline">{siteConfig.phone.primaryDisplay}</a>
                  {siteConfig.phone.secondary && (
                    <>
                      <br />
                      <a href={siteConfig.phone.secondaryTel} className="hover:underline">{siteConfig.phone.secondaryDisplay}</a>
                    </>
                  )}
                </span>
              </button>
            </li>
            <li>
              <button
                onClick={() => { void copy(siteConfig.email.primary, 'Email'); trackEvent('click_copy_email'); }}
                className="flex items-start gap-2 text-[var(--color-text-muted)] hover:text-[var(--color-brand)] transition-colors text-left"
              >
                <Mail size={15} className="mt-0.5 shrink-0" />
                <span>
                  <a href={`mailto:${siteConfig.email.primary}`} className="hover:underline">{siteConfig.email.primary}</a>
                  <br />
                  <a href={`mailto:${siteConfig.email.secondary}`} className="hover:underline">{siteConfig.email.secondary}</a>
                </span>
              </button>
            </li>
            <li>
              <div className="flex items-start gap-2 text-[var(--color-text-muted)]">
                <MapPin size={15} className="mt-0.5 shrink-0" />
                <div>
                  {addressLines.map((line, i) => (
                    <span key={i} className="block text-xs leading-relaxed">{line}</span>
                  ))}
                </div>
              </div>
            </li>
          </ul>
        </div>

        {/* Map */}
        <div>
          <h3 className="text-mono text-[var(--color-text-muted)] mb-4">Find Us</h3>
          <MapEmbed
            src={siteConfig.maps.embedUrl}
            title="Staple Trading Academy location"
            className="w-full h-48 rounded-xl overflow-hidden"
          />
          <a
            href={siteConfig.maps.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 text-sm text-[var(--color-brand)] hover:underline"
            onClick={() => trackEvent('click_get_directions')}
          >
            Get directions <ExternalLink size={13} />
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-6 overflow-hidden">
        <p
          aria-hidden="true"
          className="flex justify-center gap-[0.3em] whitespace-nowrap select-none font-serif font-bold text-[clamp(3rem,14vw,12rem)] leading-[0.9] tracking-[-0.02em] text-[var(--color-text)]"
        >
          {['Staple', 'Trading'].map((word, wordIndex) => (
            <span
              key={word}
              className={wordIndex === 1 ? 'text-[var(--color-brand)]' : undefined}
            >
              {Array.from(word).map((letter, index) => (
                <span
                  key={`${letter}-${index}`}
                  className="inline-block transition-transform duration-300 ease-out hover:-translate-y-1 hover:-rotate-3 hover:text-[var(--color-brand)]"
                >
                  {letter}
                </span>
              ))}
            </span>
          ))}
        </p>
      </div>
    </footer>
  );
}
