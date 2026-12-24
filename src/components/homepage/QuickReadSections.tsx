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
    summary: "A year of using AI hadn't turned into anything useful in the business, so we put Claude on the repetitive work and got HubSpot outreach running in his voice, with Manny approving it from his phone.",
    excerpt: MANNY_EXCERPT,
  },
  {
    client: SHANNON,
    headline: "Shannon: $10,000 a year saved, 10–20 hours a week back",
    summary: "She was doing every job herself. I found where it jammed, filled in the training she'd missed, and built her a site that gets seen.",
    excerpt: SHANNON_EXCERPT,
  },
  {
    client: BRENDA,
    headline: "Brenda, four months later: building her own AI tools",
    summary: "She didn't know what to ask for at the start (most people don't). Four months in, she was using AI at work and at home, and building tools of her own.",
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
    <QuickSection id={SECTION_IDS.services} title="What it costs, before you book anything" dark>
      <OpenOnHash id={SECTION_IDS.mentoring} />
      <div className="quick-list quick-offers">
        <QuickDisclosure label="AI isn't fitting anywhere yet" note={`Agent Permission Audit, ${AUDIT_PRICE_LABEL}.`} cue="Details">
          <p>Ninety minutes together. You leave with a permission map and three ranked actions, and if I can't find three worth doing, you don't pay.</p>
          <QuickLink href="/audit">Agent Permission Audit</QuickLink>
        </QuickDisclosure>
        <QuickDisclosure label="Build it with me, monthly" note={`Done-With-You, from ${DONE_WITH_YOU_CORE_LABEL} a month.`} cue="Details">
          <p>We build one agent department at a time, you approve the permission list, and a verifier checks the work so you're only pulled in when something's off.</p>
          <QuickLink href="/done-with-you">Done-With-You Monthly</QuickLink>
        </QuickDisclosure>
        <QuickDisclosure id={SECTION_IDS.mentoring} label="Teach me to run it" note={`AI mentoring. As low as ${MENTORING_AS_LOW_AS_LABEL} a session in a 20-pack.`} cue="Details">
          <p>Bring the work you're actually doing, because that's the curriculum. Supervising agent teams is judgment, and judgment doesn't transfer from slides.</p>
          <QuickLink href="/ai-mentoring">See mentoring prices</QuickLink>
        </QuickDisclosure>
        <QuickDisclosure id="ai-implementation" label="Just build the thing" note={`Agent Department Provisioning, ${CUSTOM_PROVISIONING_RANGE_LABEL} by scope, fixed before we start.`} cue="Details">
          <p>I build it in your accounts, hand over the keys and the runbook, and leave. The system is yours after that, because it was yours the whole time.</p>
          <QuickLink href="/custom-ai-provisioning">See a custom build</QuickLink>
        </QuickDisclosure>
        <QuickDisclosure label="I need a page that gets found" note={`${DIGITAL_IDENTITY_LABEL} by complexity.`} cue="Details">
          <p>A landing page buyers can find, written so AI agents can read it without guessing what you sell.</p>
          <QuickLink href="/intake/digital-identity">Landing Page + Visibility Package</QuickLink>
        </QuickDisclosure>
      </div>
      <p>Most of this work, about 80% of it, is auditing and cutting. Building comes after, once there's something worth building.</p>
      <QuickLink href="/services">All services and prices</QuickLink>
    </QuickSection>
  );
}

export const QUICK_PROBLEMS = [
  ["It forgets what I told it", "Your rules and project facts belong in one file the AI reads every time, not buried in a chat you'll lose. Open a fresh chat and check whether it actually uses them."],
  ["It says it’s done. Nobody checked", "Somebody has to check. Decide what it can do alone and what waits for your approval, then make it show that approval step before it acts."],
  ["I keep running out of usage", "Running the strongest model on everything burns usage on work a cheaper model handles fine, so save the big one for the hard calls and test the swap on a routine job first."],
  ["The answer doesn’t fit my business", "Start from a real example, give it the files it was missing, then put its answer next to yours. The gap between the two is the brief."],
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
    <QuickSection id={SECTION_IDS.lastMile} title="Starting is boring, on purpose" split>
      <div className="quick-steps">
        <p id="stats">I’ve deployed 40+ AI systems. The ones still running have a clear job and a human who knows when to step in. The rest were demos.</p>
        <ol>
          <li><strong>Send one task.</strong> WhatsApp is fine, a call works too, and either way tell me what you tried before it broke.</li>
          <li><strong>We pick the smallest fix worth doing</strong> and agree how you'll know it worked, before anyone writes a six-month roadmap.</li>
          <li><strong>Then you run it without me,</strong> using the setup and notes left behind, and we test that before anyone calls it done.</li>
        </ol>
        <QuickLink href="/concepts/the-last-mile">Read about the last mile</QuickLink>
      </div>
    </QuickSection>
  );
}

export const QUICK_FAQ = [
  ["Who is this for?", "Small business owners, mostly, plus executives and entrepreneurs who'll actually touch the tools themselves. If what you want is a slide deck, I'm not your consultant."],
  ["Do I need to know how to code?", "No code required. Bring a task you already do every week, we'll get AI doing it with checks you can see, and you'll be able to repeat it without me."],
  ["Do I need to switch tools?", "Keep what you use for now. If switching would help, I'll say why, what it costs, and what you'd lose in the move."],
  ["Who owns what we build?", "You do: the data, the setup, the accounts. I work inside yours and leave instructions written for whoever has to run it on a Tuesday, not for me."],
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
      <p>Answer a few questions and get a first move that isn't buying another subscription.</p>
      <QuickLink href="/assessment">Take the free AI assessment</QuickLink>
    </QuickSection>
  );
}

export function QuickContact() {
  return (
    <QuickSection id={SECTION_IDS.connect} title="Bring me one task" dark split>
      <p>Show me the exact place it got stuck, what you tried, and what it did instead. Screenshots welcome. Vague dread also welcome, we can work with that.</p>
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
