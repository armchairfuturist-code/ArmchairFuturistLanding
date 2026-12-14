import Image from "next/image";
import type { Testimonial } from "@/content/testimonials";

/**
 * A client's face, or their initials until a portrait lands in public/.
 *
 * Decorative by design: the name always sits in the caption beside the avatar,
 * so an empty alt stops a screen reader announcing it twice.
 *
 * Cloudflare Workers has no image optimizer (next.config.ts sets
 * `images.unoptimized`), so <Image> ships whatever file it is handed. These
 * avatars paint at 40px and 56px, so they point at the pre-scaled 2x WebP from
 * scripts/gen-portraits.mjs rather than the multi-hundred-KB originals.
 * `src/lib/__tests__/portraits.test.ts` fails if a portrait loses its files.
 */
const SIZES = {
  40: { file: 80, shape: "h-10 w-10 text-sm" },
  // 48px @2x is 96px; the 112px file covers it, so no third variant exists.
  48: { file: 112, shape: "h-12 w-12 text-sm" },
  56: { file: 112, shape: "h-14 w-14 text-lg" },
} as const;

export function ClientAvatar({
  client,
  size = 56,
}: {
  client: Testimonial;
  size?: keyof typeof SIZES;
}) {
  const { file, shape } = SIZES[size];

  if (client.imageSrc) {
    const src = client.imageSrc.replace(/\.[^.]+$/, `-${file}.webp`);
    return (
      <Image
        src={src}
        alt=""
        width={size}
        height={size}
        className={`${shape} shrink-0 rounded-full object-cover`}
      />
    );
  }

  const initials = client.name
    .split(/\s+/)
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <span
      aria-hidden="true"
      className={`flex ${shape} shrink-0 items-center justify-center rounded-full bg-hp-electric/10 font-display font-medium text-hp-electric`}
    >
      {initials}
    </span>
  );
}
