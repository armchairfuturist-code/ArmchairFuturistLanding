# The permanent writing archive

Use `https://thearmchairfuturist.com/blog` as Alex Myers’s public archive. Give each new piece one `/blog/<slug>` address. Share that link when posting elsewhere. Keep the slug when a title or platform changes.

The index is `src/content/writing-index.json`. Each local article has a matching JSON file in `src/content/writing-bodies/` with portable HTML and original source links. These files can move to another static host without the platform accounts. A Git clone contains the archived text, not original images, video, attachments, or comments. Back up the repository and renew the domain independently of hosting.

## Add writing

- Substack: run `node scripts/import-substack.mjs` with the project dependencies installed. It enumerates the public archive, without login. New editions are references until a reviewer checks the byline, audience, rights, and body, then adds the post ID to the script’s reviewed set. Run again to save the text. Paid editions remain links.
- Other platforms: stage **only reviewed public posts** in a JSON array outside Git. Each record needs `title`, `date` (ISO), `source` (canonical HTTPS permalink), `text`, and `author: "Alex Myers"`. Use `python3 scripts/import-writing.py reviewed.json --references refs.json`. Reference records need only `title`, `date`, and `source`. Omit `--references` when unnecessary. Verify the account or structured author profile; a matching name or article slug is not proof.
- Never upload raw platform exports, DMs, subscriber lists, coauthors’ material, or drafts. Keep third-party guest publications as references unless republication rights are clear. Do not treat shared headlines as authored essays. Manually review updates, removals, and suspected cross-posts; matching topics are not proof of identical text.
- Keep prior URLs and source links. If a publisher disappears, keep the verified local article. If access or rights change, review the saved body explicitly. Source-only entries are pointers, not backups.
- Run `npx vitest run` and `npm run build`. Review the diff before pushing. The existing `main` deployment serves the archive from Cloudflare. Confirm a saved article returns its text and a same-domain canonical URL.

## Identity and remaining recovery

The site's about page identifies Alex and his LinkedIn and GitHub profiles. The GitHub profile links `@alexmyers83` on X. Paragraph and Farcaster connect through the same public wallet identity. The guest author page at <https://benmcdougal.com/brewed-from-within/contributing-authors/alex-myers/> links this domain. Use those links as identity anchors, not a general search for “Alex Myers.”

For older gaps, start with the operator’s LinkedIn posts/shares and articles exports, X posts archive, former domain names, and old publishing handles. Compare stable source URLs, full text, dates, and bylines before adding anything. Request original media and republication permissions separately. Never infer that the oldest retrieved item is the first ever published.
