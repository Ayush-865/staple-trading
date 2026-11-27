/** Lightweight wrapper around Vercel Analytics track() */
export function trackEvent(name: string, props?: Record<string, string | number>) {
  try {
    // Dynamic import so it's tree-shaken if not used
    import('@vercel/analytics').then((mod) => {
      if (typeof mod.track === 'function') {
        mod.track(name, props);
      }
    }).catch(() => {
      // Analytics not available — safe no-op
    });
  } catch {
    // Safe no-op
  }
}
