import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { WorkflowWorkbench } from "./WorkflowWorkbench";

vi.mock("@/lib/analytics", () => ({ trackEvent: vi.fn() }));

afterEach(() => vi.unstubAllGlobals());

describe("workbench", () => {
  it("starts on the notes and advances without taking focus away from the radio group", () => {
    render(<WorkflowWorkbench />);
    expect(screen.getByRole("radio", { name: "Raw notes" })).toBeChecked();
    fireEvent.click(screen.getByRole("button", { name: "Review the AI draft" }));
    const draft = screen.getByRole("radio", { name: "AI draft" });
    expect(draft).toBeChecked();
    expect(draft).toHaveFocus();
    fireEvent.click(screen.getByRole("button", { name: "Keep Friday" }));
    expect(screen.getByText(/friday was never confirmed/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Check the date" }));
    expect(screen.getByRole("radio", { name: "Handoff" })).toBeChecked();
  });

  it("copies an actionable check rather than a sales message", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    render(<WorkflowWorkbench />);
    fireEvent.click(screen.getByRole("button", { name: "Copy the check" }));
    await waitFor(() => expect(writeText).toHaveBeenCalledWith(expect.stringContaining("Check dates against the source.")));
    expect(await screen.findByRole("button", { name: "Rule copied" })).toBeInTheDocument();
  });
});
