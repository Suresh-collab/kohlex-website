// Analytics events (audit K-08: track form submits and call clicks).
//
// Base.astro sets up window.gtag. It only loads Google Analytics 4 when
// PUBLIC_GA4_ID is set; without it, events just collect in window.dataLayer,
// which is how they are checked in the browser before an account exists.
declare global {
  interface Window { dataLayer: unknown[]; gtag: (...args: unknown[]) => void }
}

export function track(event: string, params: Record<string, string> = {}) {
  window.gtag?.('event', event, params);
}
