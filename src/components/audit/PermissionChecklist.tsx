"use client";

import { useState } from "react";

const ITEMS = [
  "List every tool your agents can touch. If you cannot list it, you cannot revoke it.",
  "Named accounts only. Never a shared password.",
  "Read before write. Draft before send. You approve exceptions, not everything.",
  "Least privilege, time-boxed, logged. Keys expire by default.",
  "One kill switch you have actually tested.",
];

export default function PermissionChecklist() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    try {
      const r = await fetch("/api/lead-capture", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "permission-checklist" }),
      });
      setState(r.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }
  return (
    <section className="mb-8 rounded-hp-xl border border-hairline-strong p-6">
      <h2 className="font-display text-xl font-medium text-ink mb-2">
        Not ready? Take the 5-point permission checklist.
      </h2>
      <p className="text-base text-charcoal font-sans leading-relaxed mb-4">
        The same five checks the audit starts with. Email for follow-up, checklist on screen now. No guide, no drip campaign.
      </p>
      {state === "done" ? (
        <ol className="list-decimal pl-5 space-y-2 text-base text-charcoal font-sans leading-relaxed">
          {ITEMS.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ol>
      ) : (
        <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
          <label className="sr-only" htmlFor="checklist-email">Email</label>
          <input
            id="checklist-email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@business.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="min-h-[48px] flex-1 rounded-hp-pill border border-input bg-transparent px-5 text-base"
          />
          <button
            type="submit"
            disabled={state === "sending"}
            className="min-h-[48px] rounded-hp-pill bg-lc-canvas px-6 font-mono text-base text-lc-ink disabled:opacity-60"
          >
            {state === "sending" ? "Sending" : "Show me the checklist"}
          </button>
        </form>
      )}
      {state === "error" && (
        <p role="alert" className="mt-3 text-base text-charcoal font-sans">
          That did not go through. Text me on WhatsApp instead, same checklist.
        </p>
      )}
    </section>
  );
}
