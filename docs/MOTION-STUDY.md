# Motion study: Follow the work

**Quality line:** The motion makes ownership visible without delaying the headline or the contact link.

**Identity:** An illuminated routing drawing from a technical atlas. Preserve the live headline, offer, dark opening, and page below it. Trade the ambient particle field for a drawing the visitor can take from uncertainty to ownership.

| Token in `:root` | Value | Use |
|---|---|---|
| `--ms-bg` | `#111720` | Ink field |
| `--ms-surface` | `#202b3b` | Instrument components |
| `--ms-text` | `#f5f4ec` | Text and the primary path |
| `--ms-muted` | `#aab8cc` | Legends and secondary lines |
| `--ms-accent` | `#9ac2ff` | Controls and reviewed output |

IBM Plex Sans Condensed gives the headline the proportions of printed instrument lettering. Public Sans keeps the guide and controls neutral. One proof mark brackets “stuck with AI.”

Render the headline, action, explanation and initial SVG on the server. Load the interaction separately from the copy. Use Motion to interpolate the same authored paths rather than fade between unrelated screenshots. The controls do not autoplay, pin scroll, or require a new dependency. With reduced motion, show each shape directly. With JavaScript off, retain the opening and an explanation beside the static illustration. Keep the new version private on Tailscale. Do not merge it to main without approval.

## Preview check

Build with `AF_MOTION_PREVIEW=1 npm run build` to include the preview-only `X-Robots-Tag: noindex, nofollow` header. Serve the isolated build on the tailnet only. Keep `main` unchanged.

Verified in Chromium at 1440, 390 and 320px. Checked keyboard and touch input, rapid changes, reduced motion, and the static version without JavaScript. Axe found no violations in the changed hero at 1440 and 390px. The SEO/GEO checks and all 294 existing tests passed.
