import { ContactNoteForm } from "./ContactNoteForm";
import { QuickDisclosure, QuickLink, QuickSection } from "./QuickReadPrimitives";
import { OpenOnHash } from "@/components/ui/open-on-hash";
import { ProofArticle, RotatingProof, type ProofStory } from "./RotatingProof";
import { BookCallButton } from "@/components/ui/BookCallButton";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { TESTIMONIALS } from "@/content/testimonials";
import { AUDIT_PRICE_LABEL, CUSTOM_PROVISIONING_RANGE_LABEL, DIGITAL_IDENTITY_LABEL, DONE_WITH_YOU_CORE_LABEL, MENTORING_AS_LOW_AS_LABEL } from "@/lib/pricing";
import { SECTION_IDS } from "@/lib/homepage-sections";
import { HOME_QUICK_FAQ } from "@/content/home-faqs";

export const MANNY = TESTIMONIALS.find(({ slug }) => slug === "manny-toribio");
export const SHANNON = TESTIMONIALS.find(({ slug }) => slug === "shannon-myers");
export const BRENDA = TESTIMONIALS.find(({ slug }) => slug === "brenda-fonseca");
export const MANNY_EXCERPT = "The best part: Alex teaches you to run and understand the tools yourself instead of depending on him.";
export const SHANNON_EXCERPT = "He found what was blocking me, got me the technology training I was missing, and built a website that gets seen. He has saved me over $10,000 a year. I save 10 to 20 hours a week now.";
export const BRENDA_EXCERPT = "Now I have a foundational understanding of what AI actually is and how I can use it as a tool in my daily productivity for both work and personal - even using it to do my own coding to create customized productivity skills.";

const MANNY_STORY: ProofStory | undefined = MANNY && {
  client: MANNY,
  headline: "A year chatting with AI. Then outreach approvals hit his phone.",
  summary: "Manny used AI for a year. Nothing moved. We cleaned hundreds of companies and thousands of contacts into HubSpot, put Claude on repetitive work, left Manny one job: approve outreach in his voice, from his phone. He runs it without me.",
  excerpt: MANNY_EXCERPT,
};

export const ROTATING_STORIES: ProofStory[] = [
  SHANNON && {
    client: SHANNON,
    headline: "10 to 20 hours a week back. $10,000 a year saved.",
    summary: "She did every job herself. I found the jam, filled training gaps, built her a site that gets seen.",
    excerpt: SHANNON_EXCERPT,
  },
  BRENDA && {
    client: BRENDA,
    headline: "She builds her own tools now.",
    summary: "She didn't know what training to ask for. Now she uses AI at work and home, and builds her own tools.",
    excerpt: BRENDA_EXCERPT,
  },
].filter((story): story is ProofStory => Boolean(story));

export function QuickProof() {
  return (
    <QuickSection id={SECTION_IDS.caseStudies} title="Client results" split>
      <div id="testimonials" className="quick-proof-list">
        <div id="full-testimonials">
          {MANNY_STORY && <ProofArticle {...MANNY_STORY} />}
          <RotatingProof stories={ROTATING_STORIES} />
        </div>
      </div>
      <QuickLink href="/testimonials">More client reviews</QuickLink>
    </QuickSection>
  );
}

export function QuickServices() {
  return (
    <QuickSection id={SECTION_IDS.services} title="What it costs" dark>
      <OpenOnHash id={SECTION_IDS.mentoring} />
      <div className="quick-list quick-offers">
        <QuickDisclosure label="AI isn't fitting anywhere yet" note={`Agent Permission Audit, ${AUDIT_PRICE_LABEL}.`} cue="Details">
          <p>Ninety minutes together. A permission map, three ranked actions. Can't find three you agree are worth doing? You don't pay.</p>
          <QuickLink href="/audit">Agent Permission Audit</QuickLink>
        </QuickDisclosure>
        <QuickDisclosure label="Build it with me, monthly" note={`Done-With-You, from ${DONE_WITH_YOU_CORE_LABEL} a month.`} cue="Details">
          <p>One agent department at a time. You approve permissions; a verifier checks work. You're pulled in only when something's off.</p>
          <QuickLink href="/done-with-you">Done-With-You Monthly</QuickLink>
        </QuickDisclosure>
        <QuickDisclosure id={SECTION_IDS.mentoring} label="Teach me to run it" note={`AI mentoring. As low as ${MENTORING_AS_LOW_AS_LABEL} a session in a 20-pack.`} cue="Details">
          <p>Bring real work. That's the curriculum. Judgment doesn't transfer from slides.</p>
          <QuickLink href="/ai-mentoring">See mentoring prices</QuickLink>
        </QuickDisclosure>
        <QuickDisclosure id="ai-implementation" label="Just build the thing" note={`Agent Department Provisioning, ${CUSTOM_PROVISIONING_RANGE_LABEL} by scope, fixed before we start.`} cue="Details">
          <p>I build in your accounts, hand over keys and runbook, leave. It was yours all along.</p>
          <QuickLink href="/custom-ai-provisioning">See a custom build</QuickLink>
        </QuickDisclosure>
        <QuickDisclosure label="I need a page that gets found" note={`${DIGITAL_IDENTITY_LABEL} by complexity.`} cue="Details">
          <p>A page buyers find, written so AI agents read it without guessing what you sell.</p>
          <QuickLink href="/intake/digital-identity">Landing Page + Visibility Package</QuickLink>
        </QuickDisclosure>
      </div>
      <p>I simplify AI for small business owners who don't have time to figure it out. Most of the work is audit and cut. Build after, when there's something worth building.</p>
      <QuickLink href="/services">Services and prices</QuickLink>
    </QuickSection>
  );
}

export const QUICK_PROBLEMS = [
  ["It forgets what I told it", "Put rules and project facts in one file AI reads every time, not a chat you'll lose. Open a fresh chat. Check it uses them."],
  ["It says it’s done. Nobody checked", "Decide what it does alone, what waits for approval. Make it show the approval step before it acts."],
  ["I keep running out of usage", "Strongest model on everything burns usage. Cheaper models handle routine work. Save the big one for hard calls; test the swap first."],
  ["The answer doesn’t fit my business", "Start from a real example. Give it missing files. Put its answer beside yours. The gap is the brief."],
] as const;

export function QuickProblems() {
  return (
    <QuickSection id={SECTION_IDS.problemCards} title="Where does it break?" split>
      <p>A better prompt won't fix a broken process. It speeds the mess. Four breaks come first.</p>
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
        <p id="stats">Systems still running are client-owned: clear job, human who knows when to step in. The rest were demos.</p>
        <ol>
          <li><strong>Send one task.</strong> WhatsApp or call. Say what you tried before it broke.</li>
          <li><strong>We pick the smallest fix worth doing</strong> and agree how you'll know it worked. No six-month roadmap.</li>
          <li><strong>Then you run it without me,</strong> from setup and notes I leave. We test that before calling it done.</li>
        </ol>
        <QuickLink href="/concepts/the-last-mile">The last mile</QuickLink>
        <p>Worried about your kids, your identity, or what purpose looks like after AI? Read <a href="/doom-is-easy" className="underline underline-offset-4">Doom is Easy. Abundance is Work.</a> Extremely optimistic. Pragmatically.</p>
      </div>
    </QuickSection>
  );
}

export const QUICK_FAQ = HOME_QUICK_FAQ;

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
      <p>Answer a few questions. Get a first move that isn't another subscription.</p>
      <QuickLink href="/assessment">Free AI assessment</QuickLink>
    </QuickSection>
  );
}

export function QuickContact() {
  return (
    <QuickSection id={SECTION_IDS.connect} title="Bring me one task" dark split>
      <p>Show me where it stuck, what you tried, what it did instead. Screenshots welcome. Vague dread too.</p>
      <div className="quick-actions">
        <WhatsAppButton bare location="connect_whatsapp" className="organism-button organism-button--primary quick-contact-button">Message on WhatsApp</WhatsAppButton>
        <QuickLink href="mailto:armchairfuturist@gmail.com">Email me</QuickLink>
        <BookCallButton bare icon="none" location="connect_book_call" className="quick-link">Book a call</BookCallButton>
      </div>
      <QuickDisclosure label="Send a note">
        <ContactNoteForm />
      </QuickDisclosure>
    </QuickSection>
  );
}
