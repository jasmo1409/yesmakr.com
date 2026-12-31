import type { Metadata } from 'next';
import Link from 'next/link';
import ValentineMaker from './valentine-maker';

const title = 'Will You Be My Valentine? Make a page where No runs away';
const description =
  "Ask \"Will you be my Valentine?\" with a page they can only say yes to. Add their name, copy the link and send it. Free, no sign-up.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/valentines' },
  openGraph: {
    title,
    description,
    url: '/valentines',
    siteName: 'YesMakr',
    type: 'website',
    images: [{ url: '/og-valentines.png', width: 1200, height: 630, alt: 'Will you be my Valentine? with a No button running away' }],
  },
  twitter: { card: 'summary_large_image' },
};

const FAQ = [
  ['What happens when they press No?', 'The button jumps somewhere else. After ten tries it gives up and turns into a second Yes.'],
  ['Is it free?', 'Yes. There is no sign-up and nothing to install. You make the page and get a link.'],
  ['How do I send it?', 'Copy the link and paste it into any chat, text or email. It opens in the browser on a phone or a computer.'],
  ['Will I know if they said yes?', "The page doesn't notify you, so ask them to send you a screenshot. They can also share the page from the Yes screen."],
  ['Who can see my question?', 'Anyone who has the link. The question is part of the link itself, so keep it to things you are happy to share.'],
];

export default function ValentinesPage() {
  return (
    <div className="min-h-screen bg-[#FFF4EF] text-[#4A0713]">
      <header className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="font-display font-extrabold text-xl tracking-tight">YesMakr</Link>
        <Link href="/create?template=valentines" className="font-semibold underline underline-offset-4">More options</Link>
      </header>

      <main>
        <ValentineMaker />

        <section className="bg-[#B80F2E] text-white">
          <div className="max-w-5xl mx-auto px-4 py-14">
            <h2 className="text-3xl font-display font-extrabold tracking-tight">How to ask someone to be your Valentine</h2>
            <ol className="mt-8 grid gap-8 md:grid-cols-3 text-lg leading-relaxed">
              <li><strong className="block text-xl">1. Pick your question</strong>Ask them to be your Valentine, invite them to dinner, or go for Galentine&apos;s.</li>
              <li><strong className="block text-xl">2. Add their name</strong>Choose the look that suits the two of you. The preview updates as you go.</li>
              <li><strong className="block text-xl">3. Send the link</strong>They open it, try to press No, and find out they can&apos;t.</li>
            </ol>
          </div>
        </section>

        <section className="max-w-3xl mx-auto px-4 py-14">
          <h2 className="text-3xl font-display font-extrabold tracking-tight">Good to know</h2>
          <dl className="mt-8 space-y-7">
            {FAQ.map(([q, a]) => (
              <div key={q}>
                <dt className="text-xl font-bold">{q}</dt>
                <dd className="mt-1 text-lg leading-relaxed text-[#6B2532]">{a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="max-w-3xl mx-auto px-4 pb-16">
          <div className="border-t-2 border-[#4A0713]/15 pt-8">
            <h2 className="text-xl font-bold">Run a restaurant?</h2>
            <p className="mt-1 text-lg text-[#6B2532]">
              The same page can carry your brand, with a Yes that leads to your booking page.{' '}
              <a href="/bella-notte-valentines-demo" className="font-semibold text-[#4A0713] underline underline-offset-4">See the Valentine&apos;s dinner demo</a>
            </p>
          </div>
        </section>
      </main>

      <footer className="max-w-5xl mx-auto px-4 py-8 flex gap-5 text-sm">
        <Link href="/" className="underline">All templates</Link>
        <Link href="/privacy" className="underline">Privacy</Link>
      </footer>
    </div>
  );
}
