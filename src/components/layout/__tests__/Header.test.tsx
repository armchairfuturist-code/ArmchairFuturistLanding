import { describe, it, expect } from "vitest";
import { render, screen, fireEvent, within } from "@testing-library/react";
import Header from "@/components/layout/Header";

// jsdom does not apply Tailwind media queries. Assert that the full and
// compact menus share one breakpoint. The browser check verifies the fit.
describe("Header responsive layout", () => {
  it("shows the full navigation from 1180px", () => {
    render(<Header />);
    const nav = screen.getByRole("navigation");
    // Leave room for the shared type and three desktop actions.
    expect(nav.className).toContain("hidden");
    expect(nav.className).toContain("min-[1180px]:flex");
    // Must NOT revert to the buggy `md` breakpoint
    expect(nav.className).not.toContain("md:flex");
  });

  it("keeps the compact menu below 1180px", () => {
    render(<Header />);
    const trigger = screen.getByRole("button", { name: /toggle menu/i });
    expect(trigger).toBeInTheDocument();

    // Swap menus at the same width as the desktop navigation.
    const mobileGroup = trigger.closest("div");
    expect(mobileGroup?.className).toContain("min-[1180px]:hidden");
  });

  it("opens the mobile navigation sheet with its primary actions", () => {
    render(<Header />);
    const trigger = screen.getByRole("button", { name: /toggle menu/i });
    fireEvent.click(trigger);

    // Radix Dialog renders the mobile menu into a portal with role="dialog"
    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();

    // The mobile menu must expose the primary navigation actions
    // (scoped to the dialog so the desktop duplicates are ignored)
    expect(
      within(dialog).getByRole("link", { name: /free assessment/i }),
    ).toBeInTheDocument();
    expect(
      within(dialog).getByRole("link", { name: /^book a call$/i }),
    ).toBeInTheDocument();
    expect(
      within(dialog).queryByRole("link", { name: /whatsapp/i }),
    ).not.toBeInTheDocument();
  });

  it("keeps the open mobile menu comfortably readable over light content", () => {
    render(<Header />);
    fireEvent.click(screen.getByRole("button", { name: /toggle menu/i }));
    const dialog = screen.getByRole("dialog");

    // 35% panel passed uniform-background math but read poorly over
    // busy blurred light sections; 85% keeps the glass (blur/saturate)
    // while white links stay >13:1 even without the overlay.
    expect(dialog.className).toContain("bg-lc-canvas/85");
    // Split so Tailwind's content scan does not emit the dead 35% rule.
    expect(dialog.className).not.toContain("bg-lc-canvas/" + "35");
    expect(dialog.className).toContain("backdrop-blur-[24px]");
    // The portal escapes the header, so the menu carries its own shadow.
    expect(dialog.className).toContain("[text-shadow:");
    expect(dialog.className).toContain("border-lc-stroke/60");

    const link = within(dialog).getByRole("link", { name: /concepts/i });
    expect(link.className).toContain("text-white");
    expect(link.className).toContain("font-semibold");
    expect(link.className).not.toContain("text-lc-ink");
  });
});
