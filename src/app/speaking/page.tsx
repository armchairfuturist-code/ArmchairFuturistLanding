import type { Metadata } from "next";
import { ArrowUpRight, Plus } from "lucide-react";
import { BRAGA_AI_BUILDERS_URL, LINKEDIN_URL, SITE_URL, SPEAKING_FORM_URL, SUBSTACK_URL } from "@/lib/constants";

const title = "AI Workshops, Training & Roundtables | Alex Myers";
const description = "Bring a shared workflow or a live decision. Alex Myers leads small-team AI workshops, executive roundtables, and strategy sessions.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/speaking" },
  openGraph: { images: ["/og-card.png"], title, description, url: "/speaking", type: "website" },
};

export default function SpeakingPage() {
  return (
    <main id="main-content" className="af-home af-shell" tabIndex={-1}>
      <section className="af-wrap af-spaced af-method-inner af-teams" aria-labelledby="team-heading">
        <div>
          <h1 id="team-heading">Give AI one job your team can own.</h1>
          <p className="af-deck">I run AI workshops and executive roundtables for teams that have a workflow to improve or a decision to make.</p>
          <a className="af-button af-primary" href={SPEAKING_FORM_URL} target="_blank" rel="noopener noreferrer" data-af-action="workshop_inquiry">Ask about a workshop <ArrowUpRight size={18} aria-hidden="true" /></a>
          <p className="af-caption">Tell me the task and who does it today. A redacted example is enough.</p>
        </div>
        <div className="af-team-sheet">
          <h2>What we work out</h2>
          <dl>
            <div><dt>The task</dt><dd>Which part takes time or breaks often?</dd></div>
            <div><dt>The check</dt><dd>What should a person accept, correct, or send back?</dd></div>
            <div><dt>The owner</dt><dd>Who runs the next trial and decides if it’s worth keeping?</dd></div>
          </dl>
          <a className="af-plain-link" href="/#workbench">Try a sample workflow <ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
      </section>

      <section className="af-method af-spaced" aria-labelledby="team-formats">
        <div className="af-wrap af-method-inner">
          <div><h2 id="team-formats">Two ways to use the room.</h2><p>Start with a task that needs practice or a decision that needs an owner.</p></div>
          <div className="af-team-formats">
            <article><h3>Hands-on workshop</h3><p>Bring a shared task. Test an AI draft together and agree on what the team will check next time.</p></article>
            <article><h3>Executive roundtable</h3><p>Bring a decision. Work through the options, the trade-offs, and what your team needs to test first.</p></article>
          </div>
        </div>
      </section>

      <section className="af-wrap af-spaced af-faq" aria-labelledby="community-heading">
        <div><h2 id="community-heading">I host Braga AI Builders.</h2><p>I co-host TechLands in Braga with Subvisual. We get together to use AI on real problems.</p><a className="af-plain-link" href={BRAGA_AI_BUILDERS_URL} target="_blank" rel="noopener noreferrer">Meet the community <ArrowUpRight size={17} aria-hidden="true" /></a></div>
        <div>
          <details>
            <summary>Bio for hosts <Plus size={19} aria-hidden="true" /></summary>
            <div className="af-answer"><p>Alex Myers is an AI consultant and instructor. He leads AI workshops, executive roundtables, and strategy sessions. He is based in Braga, Portugal.</p></div>
          </details>
          <a className="af-plain-link" href={LINKEDIN_URL}>Find Alex on LinkedIn <ArrowUpRight size={17} aria-hidden="true" /></a>
          <br />
          <a className="af-plain-link" href={SUBSTACK_URL}>Read Alex’s Substack <ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
      </section>
    </main>
  );
}
