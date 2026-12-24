import { ArrowUpRight } from "lucide-react";
import { ClientAvatar } from "@/components/ui/ClientAvatar";
import { OpenOnHash } from "@/components/ui/open-on-hash";
import { TESTIMONIALS, type Testimonial } from "@/content/testimonials";
import { CASE_STUDIES } from "@/content/case-studies";
import { GITHUB_URL } from "@/lib/constants";

const byName = (name: string): Testimonial => {
  const client = TESTIMONIALS.find((item) => item.name === name);
  if (!client) throw new Error(`ProofSection: no testimonial named "${name}"`);
  return client;
};

export const FEATURED_EXAMPLES = [
  {
    client: byName("Brenda Fonseca"),
    path: "Build with me",
    title: "From unsure where to start to building her own AI tools",
    description: "Brenda came to the sessions unsure what training to ask for. Four months in, she was using AI for work and personal tasks, and building her own productivity tools.",
    excerpt: "Now I have a foundational understanding of what AI actually is and how I can use it as a tool in my daily productivity for both work and personal - even using it to do my own coding to create customized productivity skills.",
  },
  {
    client: byName("Shannon Myers"),
    path: "Built for you",
    title: "Over $10k saved and 10–20 hours back each week",
    description: "Shannon reports more than $10,000 a year saved and 10–20 hours a week returned. Alex found what was actually blocking her, updated her technology training, and built a website that gets seen. These are her reported results.",
    excerpt: "He found what was blocking me, got me the technology training I was missing, and built a website that gets seen. He has saved me over $10,000 a year.",
  },
  {
    client: byName("Manny Toribio"),
    path: "Build with me",
    title: "Hundreds of companies into HubSpot, outreach approved from his phone",
    description: "Manny had chatted with AI for over a year. A few sessions in, his Claude setup, cloud storage, and skills were handling repetitive work, and his HubSpot outreach ran in his own voice.",
    excerpt: "The best part: Alex teaches you to run and understand the tools yourself instead of depending on him. Worth every penny.",
  },
];

function ClientIdentity({ client }: { client: Testimonial }) {
  return (
    <figcaption className="mt-6 flex items-center gap-3">
      <ClientAvatar client={client} />
      <div>
        <p className="font-medium text-lc-light">{client.name}</p>
        {client.title ? <p className="text-base text-lc-ink/75">{client.title}</p> : null}
      </div>
    </figcaption>
  );
}

const disclosureClass = "cursor-pointer rounded-hp-md py-4 font-mono text-base text-lc-sky underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lc-sky focus-visible:ring-offset-4";

export default function ProofSection() {
  return (
    <section aria-labelledby="proof-heading" className="bg-lc-canvas text-lc-ink py-20 md:py-28 lc-dark">
      <div className="container mx-auto max-w-6xl px-4 md:px-6">
        <h2 id="proof-heading" className="max-w-3xl font-display text-display-lg font-light text-lc-light">
          What clients build and get back
        </h2>

        <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-8">
          {FEATURED_EXAMPLES.map((example) => (
            <article key={example.client.name} className="border-t border-lc-stroke/30 pt-6">
              <h3 className="font-display leading-tight font-light text-lc-sky">{example.title}</h3>
              <p className="mt-4 max-w-prose text-base leading-relaxed text-lc-ink/85">{example.description}</p>
            </article>
          ))}
        </div>

        <div id="testimonials" className="mt-10 scroll-mt-20">
          <div className="grid gap-8 md:grid-cols-3 md:gap-8">
            {FEATURED_EXAMPLES.map(({ client, excerpt }) => (
              <figure key={client.name} className="type-card m-0 lc-dark-frame p-6 md:p-8">
                <blockquote className="text-lc-light">
                  <p>&ldquo;{excerpt}&rdquo;</p>
                </blockquote>
                <ClientIdentity client={client} />
              </figure>
            ))}
          </div>
          <p className="mt-4 max-w-prose text-base text-lc-ink/75">Excerpts from client reviews. Individual results and timelines vary.</p>
          <OpenOnHash id="full-testimonials" />
          <details id="full-testimonials" className="mt-4 scroll-mt-20 border-b border-lc-stroke/25 pb-2">
            <summary className={disclosureClass}>Read more client reviews ({TESTIMONIALS.length} full reviews)</summary>
            <div className="grid gap-x-12 gap-y-8 py-6 md:grid-cols-2">
              {TESTIMONIALS.map((client) => (
                <figure key={client.name} className="m-0 border-t border-lc-stroke/25 pt-6">
                  <blockquote className="text-base leading-relaxed text-lc-ink/90"><p>&ldquo;{client.fullText || client.text}&rdquo;</p></blockquote>
                  <ClientIdentity client={client} />
                </figure>
              ))}
            </div>
          </details>
        </div>

        <div id="stats" className="mt-12 scroll-mt-20 rounded-hp-xl bg-lc-slate border border-lc-stroke/40 p-7 text-lc-light md:p-10">
          <h3 className="font-display text-2xl leading-tight font-light text-lc-sky">Across the work</h3>
          <dl className="mt-6 grid gap-6 md:grid-cols-2 md:gap-8">
            <div>
              <dt className="text-base text-lc-ink/85">Ownership</dt>
              <dd className="mt-2 font-display text-5xl leading-none font-light tabular-nums text-lc-light">Yours</dd>
              <dd className="mt-3 text-base leading-relaxed text-lc-ink/80">Temporary keys while we build. You keep the system, the docs, and the keys when I leave.</dd>
            </div>
            <div>
              <dt className="text-base text-lc-ink/85">Time to self-sufficiency</dt>
              <dd className="mt-2 font-display text-5xl leading-none font-light tabular-nums text-lc-light">8–10 weeks</dd>
              <dd className="mt-3 text-base leading-relaxed text-lc-ink/80">Typical guided program timeline; individual engagements can take longer.</dd>
            </div>
          </dl>
        </div>

        <details className="mt-8 border-b border-lc-stroke/25 pb-2">
          <summary className={disclosureClass}>See implementation examples</summary>
          <p className="max-w-prose py-4 text-base leading-relaxed text-lc-ink/75">Anonymized and composited from several engagements, so they do not describe the named clients above.</p>
          <div className="divide-y divide-lc-stroke/25">
            {CASE_STUDIES.map((study) => (
              <article key={study.index} className="grid gap-4 py-6 md:grid-cols-3 md:gap-8">
                <div>
                  <h3 className="font-display text-2xl leading-tight font-light text-lc-sky">{study.title}</h3>
                  <p className="mt-2 text-base text-lc-ink/75">{study.client}, {study.timeline}</p>
                </div>
                <div className="max-w-2xl space-y-4 text-base leading-relaxed text-lc-ink/90 md:col-span-2">
                  <p>{study.problem}</p>
                  <p>{study.solution}</p>
                  <ul className="list-disc space-y-2 pl-5">{study.patterns.map((pattern) => <li key={pattern}>{pattern}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </details>
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-hp-md font-mono text-base text-lc-sky underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lc-sky focus-visible:ring-offset-4">
          Browse the working projects on GitHub
          <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
