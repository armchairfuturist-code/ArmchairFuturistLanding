import { ArrowRight } from "lucide-react";

export default function SameAgentTwice() {
  return (
    <figure
      className="mt-12 max-w-3xl lc-card-frame p-6 md:p-7"
      aria-label="Diagram: an ad-hoc attempt and a skilled workflow run the same task with different cost and outcome"
    >
      <div className="divide-y divide-hairline">
        {/* Lane 1: ad-hoc */}
        <div className="pb-5 grid gap-4 sm:grid-cols-[1fr_auto_1fr_auto_1.15fr] sm:items-start">
          <div>
            <p className="text-base text-ink">Paste CSV, type a prompt, retry five times.</p>
            <p className="mt-1.5 font-mono text-base text-charcoal">ad-hoc, unlogged</p>
          </div>
          <ArrowRight className="hidden sm:block h-4 w-4 mt-1 text-charcoal shrink-0" aria-hidden="true" />
          <div>
            <p className="text-base text-ink">Frontier only</p>
            <p className="mt-1.5 font-mono text-base text-charcoal">full price, no route</p>
          </div>
          <ArrowRight className="hidden sm:block h-4 w-4 mt-1 text-charcoal shrink-0" aria-hidden="true" />
          <div>
            <p className="text-base text-ink">Looks fine, no major risks</p>
            <p className="mt-1.5 rounded-hp-xs bg-hp-soft px-2.5 py-1 text-base text-hp-electric">
              two falls missed, again
            </p>
            <p className="mt-1.5 font-mono text-base tabular-nums text-charcoal">$0.42, 45 min, varies</p>
          </div>
        </div>

        {/* Lane 2: skilled workflow */}
        <div className="pt-5 grid gap-4 sm:grid-cols-[1fr_auto_1fr_auto_1.15fr] sm:items-start">
          <div>
            <p className="text-base text-ink">CSV lands, trigger fires. Saved recipe runs.</p>
            <p className="mt-1.5 font-mono text-base text-hp-electric">scheduled, logged</p>
          </div>
          <ArrowRight className="hidden sm:block h-4 w-4 mt-1 text-hp-electric shrink-0" aria-hidden="true" />
          <div>
            <p className="text-base text-ink">Router → Plan once → Cheap workers</p>
            <p className="mt-1.5 font-mono text-base text-hp-electric">saved route</p>
          </div>
          <ArrowRight className="hidden sm:block h-4 w-4 mt-1 text-hp-electric shrink-0" aria-hidden="true" />
          <div>
            <p className="text-base text-ink">Q3 summary, risks ranked</p>
            <p className="mt-1.5 rounded-hp-xs bg-hp-soft px-2.5 py-1 text-base text-hp-electric">
              1. Meridian Foods (-38%)
            </p>
            <p className="mt-1.5 font-mono text-base tabular-nums text-hp-electric">$0.05, 4 min, repeats</p>
          </div>
        </div>
      </div>

      <p className="mt-6 border-t border-hairline pt-4 text-lg font-normal text-ink">
        Same task. Same data. Skill sets cost, proof and repeat runs.
      </p>
      <figcaption className="mt-2 text-base text-muted-foreground">
        Costs show the pattern, not a quote. Frontier retries cost more
        and drift. A cheap router, one strong plan and a saved recipe
        repeat at low cost. Names changed.
      </figcaption>
    </figure>
  );
}
