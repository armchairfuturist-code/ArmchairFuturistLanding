import type { ReactNode } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";

export function QuickLink({ href, children, id }: { href: string; children: ReactNode; id?: string }) {
  return <a className="quick-link" href={href} id={id}>{children}<ArrowRight size={16} aria-hidden="true" /></a>;
}

export function QuickDisclosure({ label, note, cue, children, id }: {
  label: string;
  note?: string;
  cue?: string;
  children: ReactNode;
  id?: string;
}) {
  return (
    <details className="quick-details" id={id}>
      <summary>
        <span className="quick-summary-copy">
          <span className="quick-summary-label">{label}</span>
          {note && <span className="quick-muted">{note}</span>}
          {cue && <span className="quick-cue-label quick-cue-small" aria-hidden="true">{cue}</span>}
        </span>
        <span className="quick-cue">
          {cue && <span className="quick-cue-label quick-cue-wide" aria-hidden="true">{cue}</span>}
          <ChevronDown size={20} aria-hidden="true" />
        </span>
      </summary>
      <div className="quick-answer">{children}</div>
    </details>
  );
}

export function QuickSection({ id, title, children, dark = false, split = false }: {
  id: string; title: string; children: ReactNode; dark?: boolean; split?: boolean;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`quick-section${dark ? " quick-dark" : ""}`}>
      <div className={`quick-rail${split ? " quick-split" : ""}`}>
        <h2 id={`${id}-title`}>{title}</h2>
        <div className="quick-section-body">{children}</div>
      </div>
    </section>
  );
}
