import type { Metadata } from 'next';
import Link from 'next/link';
import { CALENDAR_URL } from '@/lib/constants';

const title = 'Doom is Easy. Abundance is Work. | The Armchair Futurist';
const description =
  'Extremely optimistic about AI. Pragmatically. Mentoring and coaching for AI anxiety about your kids, your identity, and what purpose looks like next.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/doom-is-easy' },
  openGraph: {
    title,
    description,
    url: '/doom-is-easy',
    siteName: 'The Armchair Futurist',
    locale: 'en_US',
    type: 'website',
    images: ['/og-card.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og-card.png'],
  },
};

const paragraphs = [
  'I am extremely optimistic about AI. Pragmatically.',
  'That annoys both camps. Doomers think I missed the headlines. Hype sellers think pragmatic means slow. I have spent weekends tinkering with agents that saved nothing. Tinkering is fun. Then bills show up.',
  'Most client work starts before tools: I do not know what my kids should become. Who am I if this job goes away? Why get good at something a model does before lunch?',
  'None of that is a software question. It is ambiguous loss: grieving a future you pictured while it is still technically possible. Everyone says adapt faster, as if speed were direction.',
  "I simplify AI for small business owners who don't have time to figure it out. Figuring it out includes the fear. Pretending it is not in the room is why training bounces off smart people.",
  'Doom is tidy: jobs gone, rent due, collapse. Abundance is messy, and a lot of the mess is good news. When software, diagnostics, education, and manufactured goods get dramatically cheaper, that is not a crisis. That is your money going further and your kids getting access that used to be reserved for the rich. Prices crashing toward the cost of energy and materials is one of the best things AI does. What stays expensive is what cannot be copied: place, presence, trust, taste, and judgment. Status moves there. Harder to picture does not mean less true.',
  'As a mentor and coach for exactly this, AI anxiety about the future, I work on three plain things with clients. Stop attacking yourself for not adapting fast enough, and try understanding yourself instead. Feel the grief instead of stuffing it down and calling it productivity. Reconnect with people instead of scrolling alone while strangers perform certainty.',
  'Then we separate market change, identity change, and what you can build this quarter that you own. Your future story included. Do not rent mine.',
];

export default function DoomIsEasyPage() {
  return (
    <main id="main-content" className="min-h-[100dvh] bg-canvas">
      <article className="max-w-2xl mx-auto px-4 md:px-6 py-16 md:py-24">
        <h1 className="text-ink mb-8">Doom is Easy. Abundance is Work.</h1>
        <div className="space-y-6">
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-lg text-charcoal font-sans leading-relaxed">
              {paragraph}
            </p>
          ))}
          <p className="text-lg text-charcoal font-sans leading-relaxed">
            Book a{' '}
            <a href={CALENDAR_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              15 minute fit call
            </a>
            . Bring one stuck task, and the worry underneath it. Or start with the{' '}
            <Link href="/audit" className="underline underline-offset-4">
              $497 audit
            </Link>
            : three ranked actions you agree are worth doing, or you do not pay.
          </p>
        </div>
      </article>
    </main>
  );
}
