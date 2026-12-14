import { ArrowDown, ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { OrganismHero } from "@/components/organism/OrganismHero";
import { ClientAvatar } from "@/components/ui/ClientAvatar";
import { TESTIMONIALS } from "@/content/testimonials";
import { HOMEPAGE_SECTIONS, SECTION_IDS } from "@/lib/homepage-sections";
import { fetchSubstackPosts } from "@/lib/substack-feed";
import { buildWhatsAppHref, CALENDAR_URL, SUBSTACK_URL } from "@/lib/constants";
import { textAlex } from "@/lib/homepage-contact";
import { COACHING_PACKAGES, COACHING_PACKAGES_BY_ID, SERVICES_PRICING, resolvePricing } from "@/lib/pricing";

const guide = COACHING_PACKAGES_BY_ID.single;
const guidePrice = coachingPrice(guide);
const sprint = SERVICES_PRICING.selfSufficiency;
const audit = SERVICES_PRICING.roadmapAudit;
const textAboutSession = buildWhatsAppHref("Hi Alex, I’d like to ask about a coaching session. Here’s the task I want to work on: ");

function coachingPrice(pkg: (typeof COACHING_PACKAGES)[number]) {
  return `$${resolvePricing(pkg, "USD").total.toLocaleString("en-US")} or €${resolvePricing(pkg, "EUR").total.toLocaleString("en-US")}`;
}

function fixedPrice(offer: { priceUSD: number; priceEUR: number }) {
  return `$${offer.priceUSD.toLocaleString("en-US")} or €${offer.priceEUR.toLocaleString("en-US")}`;
}

function ClientWork() {
  const coaching = TESTIMONIALS.find(({ name }) => name === "Manny Toribio");
  const quote = "The best part: Alex teaches you to run and understand the tools yourself instead of depending on him.";

  return (
    <section id={SECTION_IDS.caseStudies} className="af-proof" aria-labelledby="af-proof-heading">
      <div className="af-wrap">
        <div className="af-section-head af-proof-head">
          <h2 id="af-proof-heading">What the work leaves behind.</h2>
          <a className="af-plain-link" href="/case-studies">Read the case studies <ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
        <div className="af-evidence">
          <article className="af-case" id="stats">
            <p className="af-case-type">Implementation example</p>
            <h3>Meeting notes became assigned work.</h3>
            <p>A team took notes every week. The follow-up lived in those notes, with no one responsible for it.</p>
            <dl>
              <div><dt>Input</dt><dd>Recurring meeting transcript</dd></div>
              <div><dt>Output</dt><dd>Action, owner, and reminder in the team’s tools</dd></div>
              <div><dt>Handoff</dt><dd>Written guide and team walkthrough</dd></div>
            </dl>
            <p className="af-caption">Composite case based on client work.</p>
          </article>
          {coaching && coaching.text.includes(quote) ? (
            <figure className="af-quote" id="testimonials">
              <blockquote><p>“{quote}”</p></blockquote>
              <figcaption>
                <ClientAvatar client={coaching} size={48} />
                <div><strong>{coaching.name}</strong><p>{coaching.title}</p></div>
              </figcaption>
              <a className="af-plain-link" href="/testimonials">Read client feedback <ArrowUpRight size={17} aria-hidden="true" /></a>
            </figure>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function WorkWithMe() {
  return (
    <section id={SECTION_IDS.services} className="af-wrap af-spaced" aria-labelledby="af-offers-heading" tabIndex={-1}>
      <div className="af-section-head">
        <h2 id="af-offers-heading">What do you want to change?</h2>
        <p>Start with the work, then pick the kind of help you need.</p>
      </div>
      <div className="af-ledger">
        <article className="af-offer" id={SECTION_IDS.mentoring} tabIndex={-1}>
          <div className="af-offer-identity"><p>One-to-one coaching</p><h3>I want to do it myself.</h3></div>
          <div className="af-offer-main">
            <p>Bring a task you do often. In a live session, I’ll help you work through it and show you how to check the result yourself.</p>
            <p className="af-cost">{guidePrice} for one 60-minute session.</p>
            <a className="af-plain-link" href={textAboutSession} data-af-action="service_path" data-af-location="coaching" target="_blank" rel="noopener noreferrer">Ask about a session <ArrowUpRight size={17} aria-hidden="true" /></a>
            <details className="af-pack-details" id="coaching-prices">
              <summary><span>Compare session packs and the Build Sprint</span><Plus size={18} aria-hidden="true" /></summary>
              <div className="af-pack-body">
                <table>
                  <caption>Total prices for one-to-one coaching</caption>
                  <thead><tr><th scope="col">Sessions</th><th scope="col">Total</th></tr></thead>
                  <tbody>{COACHING_PACKAGES.map((pkg) => <tr key={pkg.id}><th scope="row">{pkg.sessions} {pkg.sessions === 1 ? "session" : "sessions"}</th><td>{coachingPrice(pkg)}</td></tr>)}</tbody>
                </table>
                <a className="af-plain-link" href="/ai-mentoring">Read the coaching details <ArrowRight size={17} aria-hidden="true" /></a>
                <div><p><strong>8-Week Build Sprint:</strong> {fixedPrice(sprint)}. Launch an AI-powered service or brand with a playbook and hands-on coaching.</p><a className="af-plain-link" href={CALENDAR_URL} target="_blank" rel="noopener noreferrer">Discuss the Build Sprint <ArrowUpRight size={17} aria-hidden="true" /></a></div>
              </div>
            </details>
          </div>
        </article>
        <article className="af-offer" id={SECTION_IDS.speaking}>
          <div className="af-offer-identity"><p>Small-team training</p><h3>My team needs a way to use it.</h3></div>
          <div className="af-offer-main">
            <p>Bring a shared workflow or a live decision. Work through what AI should do, what people should check, and who owns the result.</p>
            <a className="af-plain-link" href="/speaking" data-af-action="service_path" data-af-location="workshops">Explore team workshops <ArrowRight size={17} aria-hidden="true" /></a>
          </div>
        </article>
        <article className="af-offer">
          <div className="af-offer-identity"><p>Implementation</p><h3>I need it built.</h3></div>
          <div className="af-offer-main">
            <p>I build around the way you already work. Start with an AI Roadmap Audit to decide what to automate, buy, or build.</p>
            <p className="af-cost">Roadmap Audit: {fixedPrice(audit)}.</p>
            <div className="af-link-row"><a className="af-plain-link" href="/services" data-af-action="service_path" data-af-location="implementation">Explore AI builds <ArrowRight size={17} aria-hidden="true" /></a><a className="af-plain-link" href="/audit" data-af-action="service_path" data-af-location="audit">See the audit</a></div>
          </div>
        </article>
      </div>
    </section>
  );
}

function Method() {
  return (
    <section id={SECTION_IDS.lastMile} className="af-method af-spaced" aria-labelledby="af-method-heading">
      <div className="af-wrap af-method-inner">
        <div>
          <h2 id="af-method-heading">The test is what happens when I leave.</h2>
          <p>AI can produce a convincing answer before anyone decides who will check it. I call that the Accountability Gap.</p>
          <a className="af-plain-link" href="/concepts/accountability-gap">Read about the Accountability Gap <ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
        <ol>
          <li><h3>Pick one repeatable task.</h3><p>Start where the same work keeps coming back.</p></li>
          <li><h3>Decide what counts as good.</h3><p>Test the result against an example you already trust.</p></li>
          <li><h3>Run it without me.</h3><p>Keep the steps and decide who handles the exceptions.</p></li>
        </ol>
      </div>
    </section>
  );
}

function CommonQuestions() {
  const questions = [
    { question: "What happens in the first coaching session?", answer: `Bring a task or a result you don’t trust. We work on it for 60 minutes over video. I send a summary of the session. One session costs ${guidePrice}.` },
    { question: "Do I need to know which AI tool to use?", answer: "No. Bring a sample of the work and an idea of what a good result looks like. Use a redacted sample if the work is private." },
    { question: "Can I start outside the US?", answer: "Yes. I work remotely with clients worldwide from Portugal. Prices are available in US dollars and euros." },
    { question: "How is the audit different from coaching?", answer: "Coaching works on a task with you. The paid audit looks across your workflows and ranks what to automate, buy, or build. You keep the report and video walkthrough.", link: { href: "/audit", text: "See what the audit includes" } },
  ];
  return (
    <section id={SECTION_IDS.faq} className="af-wrap af-spaced af-faq" aria-labelledby="af-faq-heading">
      <h2 id="af-faq-heading">Before you start.</h2>
      <div>
        {questions.map(({ question, answer, link }) => (
          <details key={question}>
            <summary><span>{question}</span><Plus size={19} aria-hidden="true" /></summary>
            <div className="af-answer"><p>{answer}</p>{link ? <a className="af-plain-link" href={link.href}>{link.text} <ArrowRight size={17} aria-hidden="true" /></a> : null}</div>
          </details>
        ))}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: questions.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) }) }} />
      </div>
    </section>
  );
}

function Assessment() {
  return (
    <section id={SECTION_IDS.assessment} className="af-wrap af-assessment-wrap" aria-labelledby="af-assessment-heading">
      <div className="af-assessment">
        <div><h2 id="af-assessment-heading">Still deciding what to work on?</h2><p>Use the free assessment to find a starting point. See your result without giving me your email.</p></div>
        <a className="af-plain-link" href="/assessment" data-af-action="assessment_start">Take the free assessment <ArrowRight size={17} aria-hidden="true" /></a>
      </div>
    </section>
  );
}

const issueDate = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export async function Newsletter() {
  const posts = (await fetchSubstackPosts(3)).filter(({ title, link }) => title && (link.startsWith("/blog/") || link.startsWith(`${SUBSTACK_URL}/`)));
  return (
    <section id={SECTION_IDS.substack} className="af-wrap af-spaced af-news" aria-labelledby="af-news-heading">
      <div>
        <h2 id="af-news-heading">Notes for the work ahead.</h2>
        <p>I write about AI, the work it changes, and what I’m still figuring out.</p>
        <a className="af-plain-link" href={`${SUBSTACK_URL}/subscribe`} target="_blank" rel="noopener noreferrer">Subscribe on Substack <ArrowUpRight size={17} aria-hidden="true" /></a>
      </div>
      <ul className="af-issues">
        {posts.length ? posts.map((post) => {
          const date = new Date(post.pubDate);
          return <li key={post.link}><a href={post.link}><span>{post.title}{Number.isFinite(date.valueOf()) ? <time dateTime={date.toISOString()}>{issueDate.format(date)}</time> : null}</span><ArrowUpRight size={19} aria-hidden="true" /></a></li>;
        }) : <li><a href="/blog"><span>Browse the writing archive</span><ArrowRight size={19} aria-hidden="true" /></a></li>}
      </ul>
    </section>
  );
}

function Contact() {
  return (
    <section id={SECTION_IDS.connect} className="af-contact af-spaced" aria-labelledby="af-contact-heading">
      <div className="af-wrap af-contact-inner">
        <div><h2 id="af-contact-heading">Tell me what’s on your desk.</h2><p>A sentence is enough. Tell me where the work stalls, and I’ll tell you if I can help.</p></div>
        <div className="af-contact-actions">
          <a className="af-button af-primary" href={textAlex} aria-label="Text Alex on WhatsApp" data-af-action="text_alex" data-af-location="contact" target="_blank" rel="noopener noreferrer">Text Alex <ArrowUpRight size={18} aria-hidden="true" /></a>
          <a className="af-plain-link" href={CALENDAR_URL} data-af-action="call_intent" data-af-location="contact" target="_blank" rel="noopener noreferrer">Book a free call <ArrowUpRight size={17} aria-hidden="true" /></a>
          <a className="af-plain-link" href="mailto:armchairfuturist@gmail.com">Email Alex</a>
        </div>
      </div>
    </section>
  );
}

const sections = {
  [SECTION_IDS.hero]: OrganismHero,
  [SECTION_IDS.caseStudies]: ClientWork,
  [SECTION_IDS.services]: WorkWithMe,
  [SECTION_IDS.lastMile]: Method,
  [SECTION_IDS.faq]: CommonQuestions,
  [SECTION_IDS.assessment]: Assessment,
  [SECTION_IDS.substack]: Newsletter,
  [SECTION_IDS.connect]: Contact,
};

/** One ordered record; no opacity-gated bodies or estimated section heights. */
export function HomepageComposition() {
  return HOMEPAGE_SECTIONS.map((id) => {
    const Section = sections[id];
    return <Section key={id} />;
  });
}
