import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Header from "@/components/layout/Header";

vi.mock("next/navigation", () => ({ usePathname: () => "/case-studies" }));

describe("header wayfinding", () => {
  it("names the current route and leaves a direct contact path", () => {
    render(<Header />);
    const nav = screen.getByRole("navigation", { name: "Primary" });
    expect(within(nav).getByRole("link", { name: "Client work" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Text Alex on WhatsApp" })).toHaveAttribute("href", expect.stringContaining("https://wa.me/"));
  });

  it("closes the native mobile disclosure on Escape and restores focus", () => {
    const { container } = render(<Header />);
    const disclosure = container.querySelector("details")!;
    const trigger = disclosure.querySelector("summary")!;
    disclosure.open = true;
    expect(within(disclosure).getByText("Take the free assessment")).toHaveAttribute("href", "/assessment");
    fireEvent.keyDown(document, { key: "Escape" });
    expect(disclosure.open).toBe(false);
    expect(trigger).toHaveFocus();
  });
});
