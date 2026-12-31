import Script from 'next/script'

/** Consent banner and Google Analytics. The code is in public/track.js, shared with the demo pages. */
export function GoogleAnalytics() {
  return <Script src="/track.js" strategy="afterInteractive" />
}
