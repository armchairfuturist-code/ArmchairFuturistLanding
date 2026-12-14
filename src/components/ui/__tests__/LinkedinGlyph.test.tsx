import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import LinkedinGlyph from "../LinkedinGlyph";

describe("LinkedinGlyph", () => {
  it("renders a decorative currentColor glyph with caller classes", () => {
    const { container } = render(<LinkedinGlyph className="mr-2 h-4 w-4" />);
    const svg = container.querySelector("svg")!;
    expect(svg.getAttribute("viewBox")).toBe("0 0 24 24");
    expect(svg.getAttribute("fill")).toBe("currentColor");
    expect(svg.getAttribute("aria-hidden")).toBe("true");
    expect(svg.getAttribute("class")).toContain("h-4 w-4");
    expect(svg.querySelector("path")!.getAttribute("d")).toContain("M20.447 20.452");
  });
});
