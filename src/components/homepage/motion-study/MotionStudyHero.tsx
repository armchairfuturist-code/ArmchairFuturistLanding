import { ArrowUpRight } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/constants";
import { SINGLE_SESSION_LABEL } from "@/lib/pricing";
import { HandoffDrawing } from "./HandoffDrawing";
import "./motion-study.css";

export function MotionStudyHero() {
  return (
    <section id="hero" className="motion-study" aria-labelledby="ms-heading">
      <div className="ms-layout">
        <div className="ms-copy">
          <h1 id="ms-heading">Show me where you got <span>stuck with AI.</span></h1>
          <p>Tell me the task. I’ll tell you whether I can help. You don’t need to know which tool to ask for.</p>
          <p className="ms-offer">One-to-one AI coaching for individuals and small teams. {SINGLE_SESSION_LABEL} for a single session.</p>
          <div className="ms-action"><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Message Alex on WhatsApp <ArrowUpRight size={18} aria-hidden="true" /></a><p>Free to ask. No call to book.</p></div>
        </div>
        <HandoffDrawing />
      </div>
      <noscript><style>{`.ms-figure:not([data-ready]) .ms-controls, .ms-figure:not([data-ready]) .ms-state { display: none; } .ms-figure .ms-explanation { min-height: 0; }`}</style></noscript>
    </section>
  );
}
