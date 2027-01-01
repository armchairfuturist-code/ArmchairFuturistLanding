import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { DESIGN_SCALE } from "../design-scale";

/**
 * Off-scale guard for STYLEBOOK.md. Each rule names the fault it catches;
 * planting any one of them in a component must fail this file.
 */
const SRC = join(process.cwd(), "src");

function sourceFiles(dir: string, ext: RegExp): string[] {
  return readdirSync(dir).flatMap((entry) => {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) return sourceFiles(full, ext);
    if (full.includes("__tests__")) return [];
    return ext.test(full) ? [full] : [];
  });
}

const tsx = sourceFiles(SRC, /\.tsx$/).map((file) => ({
  rel: file.slice(SRC.length + 1),
  text: readFileSync(file, "utf8"),
}));

function offenders(pattern: RegExp, ok: (m: RegExpExecArray) => boolean) {
  const bad: string[] = [];
  for (const { rel, text } of tsx) {
    for (const m of text.matchAll(pattern)) {
      if (!ok(m)) bad.push(`${rel}: ${m[0]}`);
    }
  }
  return bad;
}

describe("design scale (STYLEBOOK.md)", () => {
  it("motion durations stay on the 140/180/200/240 scale", () => {
    const bad = offenders(/\bduration-(?:\[(\d+)ms\]|(\d+))\b/g, (m) =>
      (DESIGN_SCALE.durationMs as readonly number[]).includes(
        Number(m[1] ?? m[2]),
      ),
    );
    expect(bad).toEqual([]);
  });

  it("spacing stays on the 4pt grid, no half steps", () => {
    const bad = offenders(
      /\b(?:gap(?:-[xy])?|space-[xy]|[pm][xytrbl]?)-\d+\.5\b/g,
      () => false,
    );
    expect(bad).toEqual([]);
  });

  it("no arbitrary text size or leading", () => {
    expect(offenders(/\b(?:text|leading)-\[/g, () => false)).toEqual([]);
  });

  it("headings carry no dead size/weight/family/leading/tracking classes", () => {
    // globals.css sizes h1-h6 by element at higher specificity, so these
    // classes never rendered. Keeping them out keeps source honest.
    const dead =
      /^(?:sm:|md:|lg:|xl:)?(?:text-(?:xs|sm|base|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl|display|display-lg|display-sm|\[[^\]]+\])|leading-\S+|font-(?:light|normal|medium|semibold|bold|heading|display|body|sans|mono)|tracking-\S+)$/;
    const bad: string[] = [];
    for (const { rel, text } of tsx) {
      for (const m of text.matchAll(
        /<h[1-6]\b[^>]*?className=(?:"([^"]*)"|\{`([^`]*)`\})/g,
      )) {
        for (const tok of (m[1] ?? m[2]).split(/\s+/)) {
          if (dead.test(tok)) bad.push(`${rel}: ${tok}`);
        }
      }
    }
    expect(bad).toEqual([]);
  });

  it("elevation uses the two hp shadow tokens", () => {
    expect(
      offenders(/\bshadow-(?:sm|md|lg|xl|2xl)\b/g, () => false),
    ).toEqual([]);
  });

  it("icons stay on the 12/16/20/24 scale, no 14px", () => {
    expect(offenders(/\b(?:h|w|size)-3\.5\b/g, () => false)).toEqual([]);
  });

  it("no transition-all, named properties only", () => {
    expect(offenders(/\btransition-all\b/g, () => false)).toEqual([]);
  });

  it("colour alpha steps are the shipped set, no new steps", () => {
    const bad = offenders(
      /\b(?:bg|text|border|ring|fill|stroke|outline|decoration)-[a-z][a-z0-9-]*\/(\d+)\b/g,
      (m) => (DESIGN_SCALE.alpha as readonly number[]).includes(Number(m[1])),
    );
    expect(bad).toEqual([]);
  });

  it("no hex colours in components, tokens only", () => {
    // Exceptions: theme-color/meta, error page without the stylesheet,
    // WhatsApp brand glyph, WebGL engine, email (no CSS variables there).
    const allow = new Set([
      "app/layout.tsx",
      "app/global-error.tsx",
      "components/ui/WhatsAppGlyph.tsx",
      "components/organism/webgl-engine.ts",
    ]);
    const bad: string[] = [];
    for (const file of sourceFiles(SRC, /\.(?:tsx|ts)$/)) {
      const rel = file.slice(SRC.length + 1);
      if (allow.has(rel) || rel.startsWith("lib/email/")) continue;
      for (const m of readFileSync(file, "utf8").matchAll(/#[0-9a-fA-F]{6}\b/g)) {
        bad.push(`${rel}: ${m[0]}`);
      }
    }
    expect(bad).toEqual([]);
  });

  it("glass AA floors hold: header 55, menu 85 near-opaque, sticky 50", () => {
    const header = readFileSync(
      join(SRC, "components/layout/Header.tsx"),
      "utf8",
    );
    const sticky = readFileSync(
      join(SRC, "components/layout/StickyMobileCta.tsx"),
      "utf8",
    );
    expect(header).toContain(`bg-lc-canvas/${DESIGN_SCALE.glass.header}`);
    expect(header).toContain(`bg-lc-canvas/${DESIGN_SCALE.glass.menu}`);
    expect(sticky).toContain(`bg-canvas/${DESIGN_SCALE.glass.stickyCta}`);
    expect(sticky).toContain("WhatsApp");
  });
});
