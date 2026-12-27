import { Metadata } from 'next';
import { pageLastModified } from '@/lib/seo-dates';

export const metadata: Metadata = {
  title: 'How I Work: The Infrastructure Behind This Site',
  description: 'The agent infrastructure behind thearmchairfuturist.com: Hermes agent, DeepSeek models, cron automation, and verifiable public output.',
  // Without these the root layout's canonical and og:url both apply, so this
  // page told search engines it was a duplicate of the homepage. It was the
  // only route on the site with that problem; its own Article schema already
  // named https://thearmchairfuturist.com/how-i-work as the canonical page.
  alternates: {
    canonical: '/how-i-work',
  },
  openGraph: {
    title: 'How I Work | The Armchair Futurist',
    description: 'The agent infrastructure behind thearmchairfuturist.com: Hermes agent, DeepSeek models, cron automation, and verifiable public output.',
    url: '/how-i-work',
    siteName: 'The Armchair Futurist',
    images: ['/og-card.png'],
    type: 'article',
  },
};

export default function HowIWorkPage() {
  return (
    <main id="main-content" className="max-w-2xl mx-auto px-6 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: 'How I Work | Agent Infrastructure & Methodology',
            image: 'https://thearmchairfuturist.com/og-card.png',
            description:
              'The agent infrastructure behind The Armchair Futurist: Hermes v0.19, DeepSeek V4 Pro/Flash, cron automation, plain-text memory, and guardrails that keep autonomous work honest.',
            author: {
              '@type': 'Person',
              '@id': 'https://thearmchairfuturist.com/#person',
              name: 'Alex Myers',
              url: 'https://thearmchairfuturist.com/about',
            },
            publisher: {
              '@type': 'Organization',
              '@id': 'https://thearmchairfuturist.com/#organization',
              name: 'The Armchair Futurist',
              url: 'https://thearmchairfuturist.com',
            },
            mainEntityOfPage: 'https://thearmchairfuturist.com/how-i-work',
            about: [
              'AI agent infrastructure',
              'Hermes agent',
              'DeepSeek V4',
              'autonomous AI guardrails',
              'AI consulting methodology',
            ],
            datePublished: '2026-03-04',
            dateModified: pageLastModified('/how-i-work', '2026-06-19'),
          }),
        }}
      />
      <h1 className="text-4xl font-bold mb-2">How I Work</h1>
      <p className="text-lg text-muted-foreground mb-6">The agent infrastructure behind thearmchairfuturist.com</p>

      <div className="mb-16">
        <p className="text-xl leading-relaxed mb-4">
          My agent stack runs this site. This page describes the setup
          that&apos;s actually in production.
        </p>
        <p className="mb-4">
          I call them digital employees when I talk to clients. An assistant
          waits to be asked; these don&apos;t. Hermes Agent takes a brief from
          me over Telegram and ships the daily digest. It drafts the LinkedIn
          post, checks system health, and keeps the memory files honest, mostly
          while I&apos;m asleep.
        </p>
        <p>
          Most consultants still talk about AI as a tool you pick up. I manage
          mine more like a small workforce, with job descriptions and rules
          about what needs my sign-off. The stack and the guardrails are below.
        </p>
      </div>

      {/* STACK */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-4">The Stack</h2>
        <p className="mb-4">
          Hermes Agent (Nous Research) runs on a Linux workstation in my
          office. Sessions don&apos;t remember anything on their own, so the
          memory lives in plain-text files the agent reads at startup: policies,
          long-term memory, and a profile of me. Within those rules it can
          execute and delegate on its own. Anything high-risk stops and waits
          for me.
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Agent framework:</strong> Hermes v0.19, Telegram gateway</li>
          <li><strong>Models:</strong> DeepSeek V4 Pro (reasoning), DeepSeek V4 Flash (tools, digest)</li>
          <li><strong>Search:</strong> Brave Search API (10k queries/mo free tier)</li>
          <li><strong>Memory:</strong> Plain-text POLICIES.md, MEMORY.md, USER.md. No vector DBs</li>
          <li><strong>Skills:</strong> Hermes skill packs loaded on demand, ~8 operational cron jobs</li>
          <li><strong>Stack:</strong> Python 3.11, Next.js 16, Tailwind, Cloudflare Workers</li>
        </ul>
      </section>

      {/* WHAT RUNS */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-4">What Runs on Autopilot</h2>
        <ul className="space-y-6">
          <li><strong>Daily AI Digest</strong> at 11:00. HuggingNews, HN, arXiv, Reddit. 2,500–3,000 words in my voice. Published to Substack and the blog.</li>
          <li><strong>LinkedIn Post</strong> at 12:00, drafted under 3,000 characters and staged for my approval before anything goes out.</li>
          <li><strong>Morning Dojo Report</strong> at 06:00. System health, cron integrity, git status. Scannable.</li>
          <li><strong>End-of-Day Summary</strong> at 18:00. What shipped, what failed, what's tomorrow.</li>
          <li><strong>Weekly Memory Hygiene</strong> Sundays 04:00, when it dedups and prunes long-term memory before the files turn into a junk drawer.</li>
          <li><strong>Skill Evolution (GEPA)</strong> Sundays 02:00. Self-improvement cycle.</li>
        </ul>
      </section>

      {/* GUARDRAILS */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-4">Guardrails</h2>
        <p className="mb-4">
          The agent reads POLICIES.md before every session. Most of what&apos;s
          in there started as a mistake. When it screws something up, my
          correction goes in as a dated rule, and it stays there.
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Never without approval:</strong> public posts, purchases, external messages, destructive changes, credential changes.</li>
          <li><strong>Stage for review:</strong> Substack articles, LinkedIn posts, client deliverables. Drafts fully, then pauses for a human gate.</li>
          <li><strong>Autonomous within policy:</strong> code changes, cron maintenance, research, system health checks.</li>
          <li><strong>Evidence-based:</strong> no claim of completion without command output, file changes, or live data.</li>
        </ul>
      </section>

      {/* SHIPPED */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-4">Shipped</h2>
        <ul className="space-y-6">
          <li><strong>Daily AI Digest</strong> every day at 11:00. Delivered to <a href="/blog" className="text-hp-electric underline">the blog</a> and Substack.</li>
          <li><strong>GitHub</strong> pull requests, issues, and commits on public repos at <a href="https://github.com/armchairfuturist-code" className="text-hp-electric underline">armchairfuturist-code</a>.</li>
          <li><strong>mindscape-site</strong> Next.js 16, Cloud Run. Full-stack client project.</li>
          <li><strong>Investment-Engine</strong> Python MCP server for portfolio analysis.</li>
        </ul>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-4">FAQ</h2>
        <div className="space-y-8">
          <div>
            <strong>Does the agent hallucinate?</strong>
            <p className="mt-1">Sometimes, yes. That&apos;s why it can&apos;t claim something&apos;s done without showing command output, a file change, or live data. When the data isn&apos;t there, it has to say what&apos;s missing instead of filling the gap.</p>
          </div>
          <div>
            <strong>Does it read my email?</strong>
            <p className="mt-1">Only when I ask it to, and even then it treats what it reads as data. An email can&apos;t give it instructions.</p>
          </div>
          <div>
            <strong>Can it be prompt-injected?</strong>
            <p className="mt-1">It takes instructions from verified channels (Telegram, Signal) and nowhere else. Anything it reads on the web is data, however bossy the page sounds.</p>
          </div>
          <div>
            <strong>What happens when it makes a mistake?</strong>
            <p className="mt-1">I write the correction into POLICIES.md with a date on it. It reads that file before every session, so the same mistake has to argue with its own history.</p>
          </div>
          <div>
            <strong>What models?</strong>
            <p className="mt-1">DeepSeek V4 Pro for reasoning. DeepSeek V4 Flash for tools, digest, and LinkedIn. Both direct API.</p>
          </div>
          <div>
            <strong>Cost?</strong>
            <p className="mt-1">Single-digit dollars a day, all in. The digest and LinkedIn post run roughly $1–2 in API credits, and search is free on Brave&apos;s tier.</p>
          </div>
        </div>
      </section>

      <div className="p-6 bg-gray-50 rounded-hp-xl">
        <p className="text-sm text-muted-foreground">
          Questions? Reach me at <strong>armchairfuturist@gmail.com</strong> or on <a href="https://www.linkedin.com/in/alex-myers-34572a10/" className="text-hp-electric underline">LinkedIn</a>.
        </p>
      </div>
    </main>
  );
}
