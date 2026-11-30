import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { TESTIMONIALS } from "@/content/testimonials";

/**
 * The avatars paint at 40px, 48px and 56px, and Cloudflare Workers has no
 * image optimizer, so each render fetches its own pre-scaled file from
 * public/. A missing variant is a broken image in production, and a missing
 * script run is an invitation to point back at the multi-hundred-KB original.
 */
const PUBLIC = path.join(process.cwd(), "public");
const VARIANTS = [80, 112];

describe("client portraits", () => {
  const withPortrait = TESTIMONIALS.filter((client) => client.imageSrc);

  it("covers every testimonial that names a portrait", () => {
    expect(withPortrait.length).toBeGreaterThan(0);
  });

  it.each(withPortrait.map((client) => [client.name, client.imageSrc!]))(
    "ships a scaled variant for %s",
    (_name, imageSrc) => {
      for (const size of VARIANTS) {
        const file = path.join(
          PUBLIC,
          imageSrc.replace(/\.[^.]+$/, `-${size}.webp`),
        );
        expect(fs.existsSync(file), `${file} is missing`).toBe(true);
        // A variant that is not smaller than the original defeats its purpose.
        expect(fs.statSync(file).size).toBeLessThan(20_000);
      }
    },
  );
});
