import { ArrowDown, ArrowUpRight } from "lucide-react";
import { WorkflowWorkbench } from "@/components/homepage/WorkflowWorkbench";
import { textAlex } from "@/lib/homepage-contact";
import { SINGLE_SESSION_LABEL } from "@/lib/pricing";

export function OrganismHero() {
  return (
    <section id="hero" className="af-hero af-wrap" aria-labelledby="hero-heading">
      <div className="af-hero-copy">
        <h1 id="hero-heading">Bring me the work AI gets wrong.</h1>
        <p className="af-deck">I’m Alex Myers. I coach professionals and small teams, and build AI workflows you can run <span className="af-proof-mark">without me.</span></p>
        <div className="af-actions">
          <a className="af-button af-primary" href={textAlex} aria-label="Text Alex on WhatsApp" data-af-action="text_alex" data-af-location="hero" target="_blank" rel="noopener noreferrer">Text Alex <ArrowUpRight size={18} aria-hidden="true" /></a>
          <a className="af-plain-link" href="#workbench" data-af-action="try_workbench">Try a sample workflow <ArrowDown size={17} aria-hidden="true" /></a>
        </div>
        <p className="af-caption">One coaching session: {SINGLE_SESSION_LABEL.replace(" · ", " or ")}. No package required.</p>
      </div>
      <WorkflowWorkbench />
    </section>
  );
}
