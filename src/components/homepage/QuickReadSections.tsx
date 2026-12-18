import { ContactNoteForm } from "./ContactNoteForm";
import { QuickDisclosure, QuickLink, QuickSection } from "./QuickReadPrimitives";
import { OpenOnHash } from "@/components/ui/open-on-hash";
import { BookCallButton } from "@/components/ui/BookCallButton";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { TESTIMONIALS } from "@/content/testimonials";
import { CUSTOM_PROVISIONING_RANGE_LABEL, PROGRAM_PRICE_LABEL, SINGLE_SESSION_LABEL } from "@/lib/pricing";
import { SECTION_IDS } from "@/lib/homepage-sections";

export const MANNY = TESTIMONIALS.find(({ slug }) => slug === "manny-toribio");
export const MANNY_EXCERPT = "The best part: Alex teaches you to run and understand the tools yourself instead of depending on him.";

export function QuickProof() {
  return (
    <QuickSection id={SECTION_IDS.caseStudies} title="Manny approves his HubSpot outreach from his phone" split>
      {MANNY && <div id="testimonials">
        <OpenOnHash id="full-testimonials" />
        <p>I helped Manny Toribio set up HubSpot outreach in his own voice. He decides what gets sent.</p>
        <QuickDisclosure id="full-testimonials" label="See what Manny said">
          <blockquote><p>“{MANNY_EXCERPT}”</p></blockquote>
          <QuickLink href={`/testimonials#${MANNY.slug}`}>Read the full review</QuickLink>
        </QuickDisclosure>
      </div>}
      <QuickLink href="/testimonials">Read more client reviews</QuickLink>
    </QuickSection>
  );
}

export function QuickServices() {
  return (
    <QuickSection id={SECTION_IDS.services} title="Services and pricing" dark>
      <OpenOnHash id={SECTION_IDS.mentoring} />
      <div className="quick-list quick-offers">
        <QuickDisclosure id={SECTION_IDS.mentoring} label="AI mentoring" note="One-to-one sessions on your own work." cue="Price and details">
          <p>Start with a 60-minute session for <strong>{SINGLE_SESSION_LABEL}</strong>, or book a pack.</p>
          <QuickLink href="/ai-mentoring">See mentoring prices and packs</QuickLink>
        </QuickDisclosure>
        <QuickDisclosure id="build-sprint" label="8-week build sprint" note="Launch a service or brand built with AI." cue="Price and details">
          <p><strong>{PROGRAM_PRICE_LABEL}</strong> for 10 to 15 coaching sessions, a launch playbook, and support between sessions.</p>
          <BookCallButton bare icon="none" location="homepage_build_sprint" className="quick-link">Book a call about the sprint</BookCallButton>
        </QuickDisclosure>
        <QuickDisclosure id="ai-implementation" label="Custom AI provisioning" note="I build the workflow, set what the AI can access, and hand over the keys." cue="Price and details">
          <p><strong>{CUSTOM_PROVISIONING_RANGE_LABEL}</strong> depending on scope. I decide what your agents can access, build the workflow, and hand over a system you own.</p>
          <QuickLink href="/custom-ai-provisioning">See what a custom build includes</QuickLink>
        </QuickDisclosure>
        <QuickDisclosure label="Other ways to start">
          <div className="quick-actions">
            <QuickLink href="/audit">AI Roadmap Audit</QuickLink>
            <QuickLink href="/done-with-you">Done-With-You Monthly</QuickLink>
            <QuickLink href="/intake/digital-identity">Landing Page + Visibility Package</QuickLink>
          </div>
        </QuickDisclosure>
      </div>
      <QuickLink href="/services">See all services and prices</QuickLink>
    </QuickSection>
  );
}

export const QUICK_PROBLEMS = [
  ["It forgets what I told it", "Put your rules and project facts in one file. Start a new chat and check it uses them without a reminder."],
  ["It says it’s done. Nobody checked", "Decide what the AI can do alone and what needs your approval. Make that approval step visible before it acts."],
  ["I keep running out of usage", "Use the strongest model for hard tasks. Move routine jobs to a cheaper model after you check it gives the same answer."],
  ["The answer doesn’t fit my business", "Start with an example from your work. Give the AI the files and context it is missing, then compare its answer with the one you would give."],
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
    <QuickSection id={SECTION_IDS.lastMile} title="When we’re done, you can run it without me" split>
      <p id="stats">I’ve deployed 40+ AI systems. The useful ones have a clear job and someone who knows when to step in.</p>
      <QuickLink href="/concepts/the-last-mile">Read about the last mile</QuickLink>
    </QuickSection>
  );
}

export const QUICK_FAQ = [
  ["Do I need to know how to code?", "No. Bring a task you already do. We’ll go through the result together so you can run it again without me."],
  ["Do I need to switch tools?", "Bring what you use now. If another tool would help, I’ll explain what it changes and what it costs."],
  ["Who owns what we build?", "You own the data and the setup. I work in accounts you control and leave instructions you can use without me."],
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
      <p>Tell me what you tried and where it went wrong.</p>
      <div className="quick-actions">
        <WhatsAppButton bare location="connect_whatsapp" className="organism-button organism-button--primary quick-contact-button">Message me on WhatsApp</WhatsAppButton>
        <QuickLink href="mailto:armchairfuturist@gmail.com">Email me</QuickLink>
        <BookCallButton bare icon="none" location="connect_book_call" className="quick-link">Book a free call</BookCallButton>
      </div>
      <QuickDisclosure label="Send me a note">
        <ContactNoteForm />
      </QuickDisclosure>
    </QuickSection>
  );
}
