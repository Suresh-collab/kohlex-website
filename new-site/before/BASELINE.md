# kohlex.com — "before" baseline

Captured 8 December 2026 from the live site, Chrome (DevTools MCP). This is what the new site is measured against in Phase 5.

## What's in this folder

- `desktop/` — full-page screenshots of all 19 pages linked from the homepage (01-home … 19-privacy-policy).
- `mobile/` — full-page screenshots at 375px (phone emulation, verified 375 = 375 scroll width) for the six main pages: home, capabilities, gallery, e-NDA, contact, about.
- `lighthouse-desktop/`, `lighthouse-mobile/` — Lighthouse reports for the homepage (HTML + JSON).

## Homepage numbers

| Measure | Desktop | Mobile |
|---|---|---|
| Lighthouse Accessibility | 81 | 81 |
| Lighthouse Best Practices | 77 | 73 |
| Lighthouse SEO | 85 | 85 |
| Page load event (one run, unthrottled) | 2.4 s | — |
| Data transferred | 6.2 MB | — |
| Links going to `#` or nowhere | 9 | — |

Lighthouse performance is not included in this tool's audit. Phase 5 will run the same performance trace on old and new so the comparison is fair. The 7 August audit measured 5.4 s load on its own run; my one unthrottled run gave 2.4 s, so treat load time as noisy until both sites are measured the same way.

## Failures Lighthouse flagged on the homepage

- No meta description.
- 11–12 images with no alt text.
- 12–13 text elements below readable contrast (grey-on-white body text, the consultation button text at 2.16:1).
- Menu button has no accessible name.
- No `<main>` landmark; heading order skips levels.
- Console errors (the dead chat-bot audio files, per the August audit) and a deprecated API.
- Logo served at low resolution on mobile.

## Visible on the screenshots

- Footer still says "Copyright © 2021".
- "MECHNICAL ENGINEERING" typo in the service tabs.
- Info brochure page title is "Landing Page".
- Header shows 800.656.1952 (the August audit found it dials a different number).
