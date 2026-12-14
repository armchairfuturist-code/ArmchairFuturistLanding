import { ArrowRight } from "lucide-react";

export const metadata = { title: "Page not found | The Armchair Futurist" };

export default function NotFound() {
  return (
    <main id="main-content" className="af-home af-shell" tabIndex={-1}>
      <section className="af-wrap af-spaced af-not-found">
        <h1>This page isn’t here.</h1>
        <p>The link may be out of date. You can still find the work, or ask me where to look.</p>
        <div className="af-actions"><a href="/" className="af-button af-primary">Go to the homepage <ArrowRight size={18} aria-hidden="true" /></a><a href="/#services" className="af-plain-link">See how I can help</a></div>
      </section>
    </main>
  );
}
