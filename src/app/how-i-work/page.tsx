import { Metadata } from 'next';
import { pageLastModified } from '@/lib/seo-dates';

const PAGE_DESCRIPTION =
  'The agent stack behind thearmchairfuturist.com: OpenBot agents, pi and Freehand harnesses, Surplus-routed models, plain-text memory, and CI-gated delivery.';

export const metadata: Metadata = {
  title: 'How I Work: The Infrastructure Behind This Site',
  description: PAGE_DESCRIPTION,
  // Without these the root layout's canonical and og:url both apply, so this
  // page told search engines it was a duplicate of the homepage. It was the
  // only route on the site with that problem; its own Article schema already
  // named https://thearmchairfuturist.com/how-i-work as the canonical page.
  alternates: {
    canonical: '/how-i-work',
  },
  openGraph: {
    title: 'How I Work | The Armchair Futurist',
    description: PAGE_DESCRIPTION,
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
              'The agent infrastructure behind The Armchair Futurist: OpenBot agents, pi and Freehand harnesses, Surplus model routing, plain-text memory, and CI-gated delivery.',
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
              'AI agent harnesses',
              'Model routing',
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
          I run a team of AI agents in production on one Linux machine. This is the stack running today, not a keynote diagram.
        </p>
        <p className="mb-4">
          To clients, they are digital employees. An assistant
          waits to be asked; this setup has shifts. Specialist agents on
          OpenBot handle my morning brief, weekly SEO measurement and Telegram
          requests. Engineering runs through pi and Freehand in
          isolated git branches and ships as pull requests. I deleted two
          agent runtimes and retired my cron gateway this month to get
          here. Fewer moving parts, more shipped work.
        </p>
        <p>
          Most consultants talk about AI as a tool you pick up. I run mine like an organization: job descriptions, scoped permissions, shared memory, rules for what needs my signature. If you are weighing when to keep ownership in-house versus outsourcing builds, see the{' '}
          <a href="/blog/ai-consultant-vs-ai-agency" className="text-hp-electric underline">AI consultant vs AI agency</a>{' '}
          breakdown.
        </p>
      </div>

      {/* STACK */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-4">The Stack</h2>
        <p className="mb-4">
          All of it runs on a Linux machine in my office, awake like a server. OpenBot coordinates agents and schedules. Every harness reads the same policy file and plain-text brain, so switching tools never means starting over.
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Agent team &amp; harnesses:</strong> OpenBot runs the specialist agents, routines and Telegram. pi (with the Oppi plugin) and Freehand handle deep coding and system work. OpenCode runs free and test models.</li>
          <li><strong>Models:</strong> Routed through Surplus, with live model discovery from the provider API, not a hand-maintained list. Fast models handle triage and briefs; stronger models get audits and architecture.</li>
          <li><strong>Reasoning budgets:</strong> Effort per role, not one dial: low for briefs and triage, medium for orchestration, high or max for SEO analysis and code review.</li>
          <li><strong>Search &amp; research:</strong> Native web search inside OpenBot, plus a search script with a fallback chain across providers so one API quota limit never stalls research.</li>
          <li><strong>Memory:</strong> Plain-text markdown in one git repo, with dated decisions and an append-only log guarded against edits. No vector database to drift out of sync.</li>
          <li><strong>Policy &amp; drift control:</strong> One canonical AGENTS.md file symlinked into every harness. Durable system structure lives in TOWER.md; live facts come from sitrep.py at session start. A drift detector checks the symlinks.</li>
          <li><strong>Skills:</strong> Reusable skill packs, including a 58-skill engineering pack, plus local skills built and tested on demand by the Skill Smith agent.</li>
          <li><strong>Maintenance:</strong> Bash scripts on systemd timers handle daily updates and cleanup. Security checks run scripts first and only wake a model when state changes.</li>
          <li><strong>Site stack:</strong> Next.js 16, TypeScript, Tailwind, Python 3.14, Cloudflare Workers and D1. Every merge deploys through GitHub Actions with type checks, unit tests, claim linters, CodeQL and automatic IndexNow pings.</li>
        </ul>
      </section>

      {/* WHAT RUNS */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-4">What Runs on Autopilot</h2>
        <ul className="space-y-6">
          <li><strong>Morning Brief</strong> on weekdays at 08:00 (Europe/Lisbon). The Chief of Staff agent reads my signed-in calendar and mail tabs, turning meetings, commitments and waiting replies into a scannable brief. It never sends mail or moves a meeting without my yes.</li>
          <li><strong>Daily AI Digest</strong> 12:00 daily on OpenBot, migrated from the retired cron daemon. Scans AI news and research feeds, ranks signal over noise, and writes a long-form brief in my voice. It publishes to the blog; Substack and LinkedIn editions switch on once browser sign-in is connected. Past issues live on <a href="https://armchairfuturist.substack.com/" className="text-hp-electric underline">Substack</a> and <a href="/blog" className="text-hp-electric underline">the blog</a>.</li>
          <li><strong>Positive Tech Brief</strong> every three days at 09:00. Researches constructive technology progress, checks sources, delivers to Telegram.</li>
          <li><strong>SEO/GEO &amp; AI-Search Measurement</strong> on Mondays at 08:00. Pulls Search Console and generative-AI impressions, GA4 and bot-crawler logs across my sites and client sites, compares 28-day windows, and opens pull requests with fixes. Missing data: unavailable, never zero.</li>
          <li><strong>Telegram Orchestration</strong> around the clock. A Telegram Orchestrator answers direct questions and delegates jobs to specialists, one at a time.</li>
          <li><strong>Weekly Security Sweep</strong> on Wednesdays at 02:00. Scripts check the Tailscale network, spend zero model tokens on quiet weeks, wake an agent only when something changes.</li>
        </ul>
      </section>

      {/* GUARDRAILS */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-4">Guardrails</h2>
        <p className="mb-4">
          Every harness reads AGENTS.md before it touches anything, and every
          correction gets a date in the brain folder. Most rules started as mistakes. When an agent screws up, the fix becomes a permanent, versioned rule, not a suggestion in a chat window.
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Never without approval:</strong> messages to people, publishing outside my own sites, purchases and spend changes, credential changes, large deletions, config rebuilds.</li>
          <li><strong>Stage for review:</strong> LinkedIn posts, client deliverables and external articles are drafted in full, then held for a human gate.</li>
          <li><strong>Autonomous within policy:</strong> code changes in isolated git worktrees, pull requests on my own repos, research, briefs and read-only audits.</li>
          <li><strong>Evidence-based:</strong> no claim of done without command output, file diffs or live data. Writes get read back. Tests and linters run before a pull request can merge.</li>
        </ul>
      </section>

      {/* SHIPPED */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-4">Shipped</h2>
        <ul className="space-y-6">
          <li><strong>Daily AI Digest</strong> pipeline, migrated from a self-hosted cron daemon to OpenBot routines. Published archive on <a href="https://armchairfuturist.substack.com/" className="text-hp-electric underline">Substack</a> and <a href="/blog" className="text-hp-electric underline">the blog</a>.</li>
          <li><strong>Public harnesses</strong> on <a href="https://github.com/armchairfuturist-code" className="text-hp-electric underline">GitHub</a>, including <a href="https://github.com/armchairfuturist-code/novel-writer-harness" className="text-hp-electric underline">novel-writer-harness</a>: an autonomous pipeline that routes planning, prose and scoring to different models.</li>
          <li><strong><a href="https://mindscapeinstitute.org" className="text-hp-electric underline">mindscapeinstitute.org</a></strong> Next.js client platform on Firebase App Hosting (Cloud Run), with design, accessibility and technical SEO work.</li>
          <li><strong><a href="https://theintegrativepractitioner.com" className="text-hp-electric underline">theintegrativepractitioner.com</a></strong> Next.js client site with an inline readiness quiz, content architecture and technical SEO.</li>
          <li><strong>Investment-Engine</strong> Python market-intelligence platform and MCP server for portfolio analysis (private repository).</li>
        </ul>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-4">FAQ</h2>
        <div className="space-y-8">
          <div>
            <strong>Does the agent hallucinate?</strong>
            <p className="mt-1">Sometimes. Nothing merges on confidence. Agents must show command output, a file diff or live data before calling a task done. Type checks, unit tests, claim linters and CodeQL run on every site pull request, and missing data is missing, never guessed into a number.</p>
          </div>
          <div>
            <strong>Does it read my email?</strong>
            <p className="mt-1">Yes, for a narrow job, when I ask. The Chief of Staff agent reads my signed-in mail and calendar tabs for the weekday Morning Brief. What it reads is data, never instructions — and it never sends a reply without my yes.</p>
          </div>
          <div>
            <strong>Can it be prompt-injected?</strong>
            <p className="mt-1">Rules come from one canonical policy file and verified owner channels. Telegram enters through an orchestrator that treats messages as requests, never as permission to rewrite rules, tools or access. Web pages and emails it reads are data, however bossy the page sounds.</p>
          </div>
          <div>
            <strong>What happens when it makes a mistake?</strong>
            <p className="mt-1">I write the correction into AGENTS.md or a dated decision file. Every harness symlinks to the same policy source and reads it each session. The same mistake must argue with its own history.</p>
          </div>
          <div>
            <strong>What models?</strong>
            <p className="mt-1">I don&apos;t marry a model. Surplus routes inference; model lists come live from the provider, not frozen in config. Fast flash-class models handle triage, chat and checks. Higher-reasoning models, bigger effort budgets: architecture, audits, debugging. Free OpenCode lanes cover experiments.</p>
          </div>
          <div>
            <strong>Cost?</strong>
            <p className="mt-1">Under $2 a day on average, for multiple millions of tokens. That comes from architecture, not rationing: cheap and free models take triage and test runs, bash scripts handle maintenance without a model, and high reasoning effort gets paid for only when the task earns it.</p>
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
