import { ContactNoteForm } from "./ContactNoteForm";
import { QuickDisclosure, QuickLink, QuickSection } from "./QuickReadPrimitives";
import { OpenOnHash } from "@/components/ui/open-on-hash";
import { ClientAvatar } from "@/components/ui/ClientAvatar";
import { BookCallButton } from "@/components/ui/BookCallButton";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { TESTIMONIALS } from "@/content/testimonials";
import { AUDIT_PRICE_LABEL, CUSTOM_PROVISIONING_RANGE_LABEL, DIGITAL_IDENTITY_LABEL, DONE_WITH_YOU_CORE_LABEL, MENTORING_AS_LOW_AS_LABEL } from "@/lib/pricing";
import { SECTION_IDS } from "@/lib/homepage-sections";

export const MANNY = TESTIMONIALS.find(({ slug }) => slug === "manny-toribio");
export const SHANNON = TESTIMONIALS.find(({ slug }) => slug === "shannon-myers");
export const BRENDA = TESTIMONIALS.find(({ slug }) => slug === "brenda-fonseca");
export const MANNY_EXCERPT = "The best part: Alex teaches you to run and understand the tools yourself instead of depending on him.";
export const SHANNON_EXCERPT = "He found what was blocking me, got me the technology training I was missing, and built a website that gets seen. He has saved me over $10,000 a year. I save 10 to 20 hours a week now.";
export const BRENDA_EXCERPT = "Now I have a foundational understanding of what AI actually is and how I can use it as a tool in my daily productivity for both work and personal - even using it to do my own coding to create customized productivity skills.";

const PROOF = [
  {
    client: MANNY,
    headline: "Manny approves his HubSpot outreach from his phone",
    summary: "Manny had used AI for a year and still could not make it work in his business. Claude handled repetitive work and HubSpot outreach ran in his voice.",
    excerpt: MANNY_EXCERPT,
  },
  {
    client: SHANNON,
    headline: "Shannon reports $10,000 a year saved and 10–20 hours a week back",
    summary: "Shannon did every job herself. I found the bottleneck, updated her training, and built a site that gets seen.",
    excerpt: SHANNON_EXCERPT,
  },
  {
    client: BRENDA,
    headline: "Brenda went from unsure where to start to building her own AI tools",
    summary: "Brenda did not know what to ask for. Four months in, she was using AI at work and home and building her own tools.",
    excerpt: BRENDA_EXCERPT,
  },
].filter((item) => item.client !== undefined);

export function QuickProof() {
  return (
    <QuickSection id={SECTION_IDS.caseStudies} title="Client results" split>
      <div id="testimonials" className="quick-proof-list">
        <div id="full-testimonials">
          {PROOF.map(({ client, headline, summary, excerpt }) => client && (
            <article key={client.slug} className="quick-proof-item">
              <h3>{headline}</h3>
              <p>{summary}</p>
              <blockquote><p>“{excerpt}”</p></blockquote>
              <footer className="quick-proof-byline">
                <ClientAvatar client={client} size={40} />
                <span><strong className="quick-proof-name">{client.name}</strong>{client.title ? `, ${client.title}` : ""}</span>
                <QuickLink href={`/testimonials#${client.slug}`}>Read the full review</QuickLink>
              </footer>
            </article>
          ))}
        </div>
      </div>
      <QuickLink href="/testimonials">Read more client reviews</QuickLink>
    </QuickSection>
  );
}

export function QuickServices() {
  return (
    <QuickSection id={SECTION_IDS.services} title="Pick your door. Prices in the open." dark>
      <OpenOnHash id={SECTION_IDS.mentoring} />
      <div className="quick-list quick-offers">
        <QuickDisclosure label="Stuck, not sure where AI fits" note={`Agent Permission Audit, ${AUDIT_PRICE_LABEL}.`} cue="Details">
          <p>Ninety minutes, permission map, ranked roadmap. Three ranked actions or you do not pay.</p>
          <QuickLink href="/audit">Agent Permission Audit</QuickLink>
        </QuickDisclosure>
        <QuickDisclosure label="Want it built with you, monthly" note={`Done-With-You, from ${DONE_WITH_YOU_CORE_LABEL} a month.`} cue="Details">
          <p>One agent department, permission list and verifier, supervised by exception.</p>
          <QuickLink href="/done-with-you">Done-With-You Monthly</QuickLink>
        </QuickDisclosure>
        <QuickDisclosure id={SECTION_IDS.mentoring} label="Want to learn it yourself" note={`AI mentoring. As low as ${MENTORING_AS_LOW_AS_LABEL} a session in a 20-pack.`} cue="Details">
          <p>Judgment for supervising agent teams, on your live work.</p>
          <QuickLink href="/ai-mentoring">See mentoring prices</QuickLink>
        </QuickDisclosure>
        <QuickDisclosure id="ai-implementation" label="Want it built for you" note={`Agent Department Provisioning, ${CUSTOM_PROVISIONING_RANGE_LABEL} by scope, fixed before we start.`} cue="Details">
          <p>You own the system after.</p>
          <QuickLink href="/custom-ai-provisioning">See a custom build</QuickLink>
        </QuickDisclosure>
        <QuickDisclosure label="Need a page buyers and agents can find" note={`${DIGITAL_IDENTITY_LABEL} by complexity.`} cue="Details">
          <QuickLink href="/intake/digital-identity">Landing Page + Visibility Package</QuickLink>
        </QuickDisclosure>
      </div>
      <p>Audit and cut are 80% of the work. You have to earn the right to build.</p>
      <QuickLink href="/services">All services and prices</QuickLink>
    </QuickSection>
  );
}

export const QUICK_PROBLEMS = [
  ["It forgets what I told it", "Put your rules and project facts in one file. Start a new chat and check it uses them."],
  ["It says it’s done. Nobody checked", "Decide what the AI can do alone and what needs your approval. Show that step first."],
  ["I keep running out of usage", "Use the strongest model for hard tasks. Move routine jobs to a cheaper model with the same answer."],
  ["The answer doesn’t fit my business", "Start with a real example. Give the AI the missing files and context, then compare its answer with yours."],
] as const;

export function QuickProblems() {
  return (
    <QuickSection id={SECTION_IDS.problemCards} title="Where does it break?" split>
      <div className="quick-list">
        {QUICK_PROBLEMS.map(([label, answer]) => <QuickDisclosure key={label} label={label}><p>{answer}</p></QuickDisclosure>)}
      </div>
    </QuickSection>
  );
}

export function QuickMethod() {
  return (
    <QuickSection id={SECTION_IDS.lastMile} title="How it works" split>
      <div className="quick-steps">
        <p id="stats">I’ve deployed 40+ AI systems. The useful ones have a clear job and someone who knows when to step in.</p>
        <ol>
          <li><strong>Send one task.</strong> Use WhatsApp or book a call. Tell me what you tried and what failed.</li>
          <li><strong>Pick the first fix.</strong> Choose the smallest useful change and how to check it.</li>
          <li><strong>Run it without me.</strong> You get the setup and notes. We test that you can do it again.</li>
        </ol>
        <QuickLink href="/concepts/the-last-mile">Read about the last mile</QuickLink>
      </div>
    </QuickSection>
  );
}

export const QUICK_FAQ = [
  ["Who is this for?", "Executives, entrepreneurs, and small business owners who will use the tools themselves. If you only want a slide deck, I’m not your consultant."],
  ["Do I need to know how to code?", "No. Bring a task you already do. We’ll check the result so you can repeat it without me."],
  ["Do I need to switch tools?", "Bring what you use now. If another tool helps, I’ll explain the change and cost."],
  ["Who owns what we build?", "You own the data and the setup. I work in your accounts and leave instructions you can use without me."],
] as const;

export function QuickFaq() {
  return (
    <QuickSection id={SECTION_IDS.faq} title="Before we work together" split>
      <div className="quick-list">
        {QUICK_FAQ.map(([label, answer]) => <QuickDisclosure key={label} label={label}><p>{answer}</p></QuickDisclosure>)}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: QUICK_FAQ.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
      }) }} />
    </QuickSection>
  );
}

export function QuickAssessment() {
  return (
    <QuickSection id={SECTION_IDS.assessment} title="Not sure where to start?" split>
      <QuickLink href="/assessment">Take the free AI assessment</QuickLink>
    </QuickSection>
  );
}

export function QuickContact() {
  return (
    <QuickSection id={SECTION_IDS.connect} title="Bring me one task" dark split>
      <p>Show me where you got stuck with AI. Tell me what you tried and where it went wrong.</p>
      <div className="quick-actions">
        <WhatsAppButton bare location="connect_whatsapp" className="organism-button organism-button--primary quick-contact-button">Message me on WhatsApp</WhatsAppButton>
        <QuickLink href="mailto:armchairfuturist@gmail.com">Email me</QuickLink>
        <BookCallButton bare icon="none" location="connect_book_call" className="quick-link">Book a call</BookCallButton>
      </div>
      <QuickDisclosure label="Send me a note">
        <ContactNoteForm />
      </QuickDisclosure>
    </QuickSection>
  );
}
