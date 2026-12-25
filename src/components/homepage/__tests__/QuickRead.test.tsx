import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import SubstackSection from "@/components/sections/SubstackSection";
import { BRENDA, BRENDA_EXCERPT, MANNY, MANNY_EXCERPT, QUICK_FAQ, QuickProof, QuickServices, SHANNON, SHANNON_EXCERPT } from "../QuickReadSections";
import { CUSTOM_PROVISIONING_RANGE_LABEL, MENTORING_AS_LOW_AS_LABEL } from "@/lib/pricing";

const latest = { title: "AI Digest: December 17th, 2026", link: "/blog/ai-digest-december-17th-2026", description: "", pubDate: "2026-12-17", imageUrl: "" };

afterEach(() => vi.unstubAllGlobals());

describe("Quick Read", () => {
  it("keeps each selected proof verbatim", () => {
    expect(MANNY?.text).toContain(MANNY_EXCERPT);
    expect(SHANNON?.text).toContain(SHANNON_EXCERPT);
    expect(BRENDA?.text).toContain(BRENDA_EXCERPT);
  });

  it("names all three audiences in the fit filter", () => {
    expect(QUICK_FAQ[0][1]).toContain("Small business owners, mostly, plus executives and entrepreneurs");
  });

  it("sends readers from the homepage proof to the testimonials page", () => {
    render(<QuickProof />);
    expect(screen.getByRole("link", { name: "Read more client reviews" })).toHaveAttribute("href", "/testimonials");
    expect(screen.getByRole("heading", { name: "A year of chatting with AI. Then his phone started approving outreach." })).toBeInTheDocument();
    const rotating = screen.queryByRole("heading", { name: "10 to 20 hours a week back. $10,000 a year saved." })
      ?? screen.getByRole("heading", { name: "She builds her own tools now." });
    expect(rotating).toBeInTheDocument();
    const reviewLinks = screen.getAllByRole("link", { name: "Read the full review" });
    expect(reviewLinks).toHaveLength(2);
    expect(reviewLinks[0].getAttribute("href")).toBe("/testimonials#manny-toribio");
    expect(["/testimonials#shannon-myers", "/testimonials#brenda-fonseca"]).toContain(reviewLinks[1].getAttribute("href"));
  });

  it("keeps canonical prices in closed disclosures and does not conflate the two build offers", () => {
    const { container } = render(<QuickServices />);
    expect(container.querySelectorAll("#services details[open]")).toHaveLength(0);
    expect(container.querySelector("#ai-guidance")).toHaveTextContent(`As low as ${MENTORING_AS_LOW_AS_LABEL} a session in a 20-pack`);
    expect(container.querySelector("#ai-implementation")).toHaveTextContent(CUSTOM_PROVISIONING_RANGE_LABEL);
    expect(container.querySelector("#build-sprint")).toBeNull();
    expect(container.querySelector("a[href='/done-with-you']")).not.toBeNull();
    expect(screen.getByRole("link", { name: "Landing Page + Visibility Package" })).toHaveAttribute("href", "/intake/digital-identity");
    expect(screen.queryByRole("link", { name: /digital identity/i })).toBeNull();
  });

  it("keeps the archive and subscription paths if the live feed fails, then retries", async () => {
    const fetchMock = vi.fn().mockResolvedValueOnce({ ok: false }).mockResolvedValueOnce({ ok: true, json: async () => [latest] });
    vi.stubGlobal("fetch", fetchMock);
    const { container } = render(<SubstackSection />);
    const disclosure = container.querySelector("details")!;
    disclosure.open = true;
    expect(fetchMock).not.toHaveBeenCalled();
    const refresh = screen.getByRole("button", { name: "Refresh recent issues" });
    expect(screen.getByRole("link", { name: "Browse the writing archive" })).toHaveAttribute("href", "/blog");
    expect(screen.getByRole("link", { name: "Subscribe on Substack" })).toBeInTheDocument();
    fireEvent.click(refresh);
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("The feed didn’t load"));
    fireEvent.click(refresh);
    await waitFor(() => expect(screen.getByRole("link", { name: latest.title })).toHaveAttribute("href", latest.link));
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});
