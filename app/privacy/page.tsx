import type { Metadata } from 'next';
import Link from 'next/link';
import CookieSettings from './cookie-settings';

export const metadata: Metadata = { title: 'Privacy — YesMakr', alternates: { canonical: '/privacy' } };

export default function PrivacyPage() {
  return (
    <main className="max-w-2xl mx-auto px-4 py-12 text-gray-700 leading-relaxed space-y-6">
      <Link href="/" className="font-medium text-indigo-600 underline">YesMakr</Link>
      <h1 className="text-3xl font-display font-extrabold text-gray-900">Privacy</h1>
      <section className="space-y-2">
        <h2 className="text-xl font-bold text-gray-900">Your questions</h2>
        <p>The question you write is stored in the link itself, not in an account or database. Anyone who has the link can read it, so leave out anything private.</p>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-bold text-gray-900">Analytics</h2>
        <p>If you accept, we use Google Analytics to see which pages are opened, how visitors arrive, and which buttons they use. This includes whether Yes was clicked and how often the No button was tried. We do not send the text of your question. Some links we send to businesses carry a code that shows which message a visit came from.</p>
        <p>Google Analytics sets cookies whose names start with <code>_ga</code>, and Google processes the data for us. If you decline, it is not loaded. Your choice is saved in your browser.</p>
      </section>
      <CookieSettings />
      <section className="space-y-2">
        <h2 className="text-xl font-bold text-gray-900">Other services</h2>
        <p>Cloudflare hosts this site. Some fonts come from Google Fonts. Both receive your IP address when a page loads.</p>
      </section>
    </main>
  );
}
