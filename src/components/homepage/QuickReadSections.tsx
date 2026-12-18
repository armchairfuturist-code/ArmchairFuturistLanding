import { ContactNoteForm } from "./ContactNoteForm";
import { QuickDisclosure, QuickLink, QuickSection } from "./QuickReadPrimitives";
import { OpenOnHash } from "@/components/ui/open-on-hash";
import { ClientAvatar } from "@/components/ui/ClientAvatar";
import { BookCallButton } from "@/components/ui/BookCallButton";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { TESTIMONIALS } from "@/content/testimonials";
import { AUDIT_PRICE_LABEL, CUSTOM_PROVISIONING_RANGE_LABEL, DIGITAL_IDENTITY_LABEL, DONE_WITH_YOU_CORE_LABEL, PROGRAM_PRICE_LABEL, SINGLE_SESSION_LABEL } from "@/lib/pricing";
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
    summary: "Manny had chatted with AI for a year and still could not get it to work on his own business. A few sessions in, his Claude setup handled repetitive work, and his HubSpot outreach ran in his voice.",
    excerpt: MANNY_EXCERPT,
  },
  {
    client: SHANNON,
    headline: "Shannon reports $10,000 a year saved and 10–20 hours a week back",
    summary: "Shannon was doing every job in her business herself. I found the bottleneck, updated her technology training, and built a site that gets seen.",
    excerpt: SHANNON_EXCERPT,
  },
  {
    client: BRENDA,
    headline: "Brenda went from unsure where to start to building her own AI tools",
    summary: "Brenda did not know what training to ask for. Four months in, she was using AI at work and at home and building her own productivity tools.",
    excerpt: BRENDA_EXCERPT,
  },
].filter((item) => item.client !== undefined);

export function QuickProof() {
  return (
    <QuickSection id={SECTION_IDS.caseStudies} title="What clients get back" split>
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
    <QuickSection id={SECTION_IDS.services} title="Services and pricing" dark>
      <OpenOnHash id={SECTION_IDS.mentoring} />
      <div className="quick-list quick-offers">
        <QuickDisclosure id={SECTION_IDS.mentoring} label="AI mentoring" note={`From ${SINGLE_SESSION_LABEL} a session.`} cue="What's included">
          <p>One 60-minute session on your own work, or a pack of five, ten, or twenty. We pick one bottleneck, work it live, and leave with a step you can repeat.</p>
          <QuickLink href="/ai-mentoring">See mentoring prices and packs</QuickLink>
        </QuickDisclosure>
        <QuickDisclosure id="build-sprint" label="8-week build sprint" note={`${PROGRAM_PRICE_LABEL} for 10 to 15 sessions.`} cue="What's included">
          <p>Ten to fifteen coaching sessions, a launch playbook, and support between sessions. You leave with a launched service or brand.</p>
          <BookCallButton bare icon="none" location="homepage_build_sprint" className="quick-link">Book a call about the sprint</BookCallButton>
        </QuickDisclosure>
        <QuickDisclosure id="ai-implementation" label="Custom AI provisioning" note={`${CUSTOM_PROVISIONING_RANGE_LABEL} depending on scope.`} cue="What's included">
          <p>I decide what your agents can access, build the workflow, and hand over a system you own.</p>
          <QuickLink href="/custom-ai-provisioning">See what a custom build includes</QuickLink>
        </QuickDisclosure>
        <QuickDisclosure label="Other ways to start">
          <ul className="quick-other-list">
            <li><QuickLink href="/audit">AI Roadmap Audit</QuickLink><span className="quick-price">{AUDIT_PRICE_LABEL}</span></li>
            <li><QuickLink href="/done-with-you">Done-With-You Monthly</QuickLink><span className="quick-price">from {DONE_WITH_YOU_CORE_LABEL} a month</span></li>
            <li><QuickLink href="/intake/digital-identity">Landing Page + Visibility Package</QuickLink><span className="quick-price">{DIGITAL_IDENTITY_LABEL} by complexity</span></li>
          </ul>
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
    <QuickSection id={SECTION_IDS.lastMile} title="How it works" split>
      <div className="quick-steps">
        <p id="stats">I’ve deployed 40+ AI systems. The useful ones have a clear job and someone who knows when to step in.</p>
        <ol>
          <li><strong>Send me one task.</strong> Use WhatsApp or book a call. Tell me what you tried and where it stopped.</li>
          <li><strong>Pick the first fix.</strong> We choose the smallest useful change and agree on how to check it.</li>
          <li><strong>Run it without me.</strong> You get the setup and the notes, and we test that you can do it again.</li>
        </ol>
        <QuickLink href="/concepts/the-last-mile">Read about the last mile</QuickLink>
      </div>
    </QuickSection>
  );
}

export const QUICK_FAQ = [
  ["Who is this for?", "Owner-led businesses and small teams who will use the tools themselves. If you want a slide deck about AI and never touch it, I’m not your consultant."],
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
        <BookCallButton bare icon="none" location="connect_book_call" className="quick-link">Book a call</BookCallButton>
      </div>
      <QuickDisclosure label="Send me a note">
        <ContactNoteForm />
      </QuickDisclosure>
    </QuickSection>
  );
}
