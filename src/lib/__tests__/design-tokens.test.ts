import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * The radius scale has two anchors, and Tailwind's default scale does not hit
 * either of them: `rounded-md` is 6px where a button needs 4px, `rounded-xl` is
 * 12px where a card needs 16px. Every off-scale class was replaced with an
 * `hp-*` token in the November 2026 polish pass; this test keeps them out. See
 * DESIGN.md, "Radius".
 */
const SRC = join(process.cwd(), "src");
const OFF_SCALE = /\brounded-(?:sm|md|lg|xl|2xl|3xl)\b/;

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((entry) => {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) return sourceFiles(full);
    if (full.includes("__tests__")) return [];
    return /\.(?:tsx|ts|css)$/.test(full) ? [full] : [];
  });
}

describe("radius tokens", () => {
  it("uses only the hp-* radius scale", () => {
    const offenders = sourceFiles(SRC)
      .filter((file) => OFF_SCALE.test(readFileSync(file, "utf8")))
      .map((file) => file.slice(SRC.length + 1));

    expect(offenders).toEqual([]);
  });
});
