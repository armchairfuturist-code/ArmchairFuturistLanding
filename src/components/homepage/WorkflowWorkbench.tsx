"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight, Check, Copy } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

const steps = [
  { id: "notes", label: "Raw notes" },
  { id: "draft", label: "AI draft" },
  { id: "handoff", label: "Handoff" },
] as const;

const reuse = "Name one owner for each action. Check dates against the source. Flag anything unconfirmed for a person to review.";

/** The original tangle becomes a visible record of what each step resolved. */
function OrganismTrace() {
  return (
    <svg viewBox="0 0 200 40" fill="none" className="af-trace" aria-hidden="true">
      <path className="af-trace-ghost" d="M4 24c33 2 29-22 48-18 19 4-23 32-24 17s73-16 68 2c-4 13-62-21-24-21 35 0 40 29 69 22 26-6 25-9 55-9" />
      <g className="af-trace-notes">
        <path d="M4 24c33 2 29-22 48-18 19 4-23 32-24 17s73-16 68 2c-4 13-62-21-24-21 35 0 40 29 69 22 26-6 25-9 55-9" />
      </g>
      <g className="af-trace-draft">
        <path d="M4 27c24 0 40-13 60-14 24-2 30 15 56 14s42-10 76-10" />
        <circle cx="101" cy="24" r="4" />
      </g>
      <g className="af-trace-handoff">
        <path d="M4 27h57c13 0 18-10 33-10h102m-7-5 7 5-7 5" />
        <circle cx="61" cy="27" r="3" />
        <circle cx="120" cy="17" r="3" />
      </g>
    </svg>
  );
}

export function WorkflowWorkbench() {
  const uid = useId();
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const ruleRef = useRef<HTMLParagraphElement>(null);
  const [enhanced, setEnhanced] = useState(false);
  useEffect(() => setEnhanced(true), []);
  const [keepFriday, setKeepFriday] = useState(false);
  const [copyStatus, setCopyStatus] = useState<"idle" | "done" | "manual">("idle");

  function advance(index: number) {
    if (index === 1) setKeepFriday(false);
    inputs.current[index]?.click();
    inputs.current[index]?.focus({ preventScroll: true });
  }

  async function copyRule() {
    try {
      await navigator.clipboard.writeText(reuse);
      setCopyStatus("done");
      trackEvent("workbench_rule_copy");
    } catch {
      const selection = window.getSelection();
      if (selection && ruleRef.current) {
        const range = document.createRange();
        range.selectNodeContents(ruleRef.current);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      setCopyStatus("manual");
    }
  }

  return (
    <section id="workbench" className="af-workbench" data-enhanced={enhanced || undefined} aria-labelledby="workbench-heading" tabIndex={-1}>
      <div className="af-bench-head" id="problem-cards">
        <div>
          <h2 id="workbench-heading">The workbench</h2>
          <p>Sample: a client meeting</p>
        </div>
        <OrganismTrace />
      </div>
      <fieldset className="af-bench-steps">
        <legend className="af-sr">Choose a stage of the sample workflow</legend>
        {steps.map((step, i) => (
          <div className="af-step" key={step.id}>
            <input
              id={`${uid}-${step.id}`}
              name={`${uid}-workbench`}
              type="radio"
              className="af-sr"
              value={step.id}
              data-stage={step.id}
              defaultChecked={i === 0}
              ref={(el) => { inputs.current[i] = el; }}
              aria-controls={`${uid}-sheet-${step.id}`}
              onChange={() => {
                if (step.id === "draft") setKeepFriday(false);
                trackEvent("workbench_stage_view", { stage: step.id });
              }}
            />
            <label htmlFor={`${uid}-${step.id}`}>{step.label}</label>
          </div>
        ))}
        <div className="af-step-rail" aria-hidden="true"><span /></div>
      </fieldset>

      <div className="af-sheets">
        <article className="af-sheet af-sheet-notes" id={`${uid}-sheet-notes`} aria-labelledby={`${uid}-notes-heading`}>
          <div className="af-sheet-meta"><span>Meeting notebook</span><span>Excerpt</span></div>
          <h3 id={`${uid}-notes-heading`}>“Friday, if Legal clears it.”</h3>
          <p className="af-sheet-context">Maya will send the proposal after Legal signs off. Nobody confirmed Friday.</p>
          <p className="af-margin-note"><span aria-hidden="true">?</span> What can you safely put in an email?</p>
          <button className="af-sheet-action af-js" type="button" onClick={() => advance(1)}>Review the AI draft <ArrowRight aria-hidden="true" size={18} /></button>
        </article>

        <article className="af-sheet af-sheet-draft" id={`${uid}-sheet-draft`} aria-labelledby={`${uid}-draft-heading`} data-flagged={keepFriday || undefined}>
          <div className="af-sheet-meta"><span>AI-generated draft</span><span>Needs review</span></div>
          <h3 id={`${uid}-draft-heading`}>“Maya will send the proposal <span className="af-unconfirmed">on Friday.</span>”</h3>
          <p className="af-margin-note af-draft-feedback" role="status">
            <span aria-hidden="true">?</span>
            {keepFriday ? "Friday was never confirmed. Leaving it in turns a target into a promise." : enhanced ? "Would you keep Friday in the email?" : "Friday was never confirmed. The draft turned a target into a promise."}
          </p>
          <div className="af-sheet-choices af-js">
            <button className="af-sheet-choice" type="button" onClick={() => { setKeepFriday(true); trackEvent("workbench_review_choice", { choice: "keep" }); }}>Keep Friday</button>
            <button className="af-sheet-action" type="button" onClick={() => { trackEvent("workbench_review_choice", { choice: "check" }); advance(2); }}>Check the date <ArrowRight aria-hidden="true" size={18} /></button>
          </div>
        </article>

        <article className="af-sheet af-sheet-handoff" id={`${uid}-sheet-handoff`} aria-labelledby={`${uid}-handoff-heading`}>
          <div className="af-sheet-meta"><span>Handoff rule</span><span>Reuse this</span></div>
          <h3 id={`${uid}-handoff-heading`}>Keep Maya. Check Friday.</h3>
          <p className="af-revised">Maya sends the proposal after Legal approves. Date unconfirmed.</p>
          <p ref={ruleRef} className="af-sheet-context">{reuse}</p>
          <button className="af-sheet-action af-js" type="button" onClick={copyRule}>
            {copyStatus === "done" ? <>Rule copied <Check aria-hidden="true" size={18} /></> : <>Copy the check <Copy aria-hidden="true" size={17} /></>}
          </button>
          <span className="af-sr" role="status">{copyStatus === "done" ? "Handoff rule copied to your clipboard." : copyStatus === "manual" ? "The rule is selected. Copy it with your device’s copy command." : ""}</span>
          {copyStatus === "manual" ? <p className="af-copy-help" aria-hidden="true">Rule selected. Use your device’s copy command.</p> : null}
        </article>
      </div>
      <p className="af-bench-foot">Invented example. No account needed.</p>
    </section>
  );
}
