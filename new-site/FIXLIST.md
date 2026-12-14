# Phase 4: the audit fix list, checked on the new site

Checked 8 December 2026 against the build in `new-site/web/dist` and in Chrome on
http://localhost:5100. Source list: `Kohlex-Page-Checklist.md` (audit of 7 August 2026).

Ticks mean I saw it working or measured it, not that the code looks right.
**Waiting** means the code is done but needs something from Kohlex or from you to go live.

## Every page

| Audit item | Status | How I checked |
|---|---|---|
| Phone shows one number, dials another (K-06) | Done | 43 phone numbers in the build, 43 `tel:+18006561952` links, all the same. **Which number is real is still unconfirmed.** |
| Copyright stuck at 2021 (K-10) | Done | Footer year is set by the browser on load, so it never goes stale. |
| "Mechnical" typo, and the other typos (K-16) | Done | Searched the build for "Mechnical", "doesn'tmean", "Complaince": 0 hits. |
| Footer "Publications" goes to /books_old/ (K-16) | Done | Link removed. /books_old/ now forwards to /about/. |
| Dead Universal Analytics, add GA4, track form and call clicks (K-08) | Waiting | Code done and tested: phone clicks, email clicks, sent enquiries, signed NDAs and failed sends all record an event. GA4 loads only once a measurement ID is set in `.env`. Search Console needs the real domain, so it happens at launch. |
| Meta description, title, Open Graph on every page (K-09) | Done | 15 of 15 pages have a description and OG tags; every title is a real page name. |
| Mobile menu button has a name and works by keyboard (K-17) | Done | Real button with `aria-expanded`; Escape closes it (tested in Phase 3). |
| Fits a 375px phone (K-17) | Done | 15 of 15 pages, no sideways scroll (Phase 3). Re-checked in Phase 5. |

## Homepage

| Audit item | Status | How I checked |
|---|---|---|
| Hero button and footer CTA go to `#` (K-02) | Done | 0 `href="#"` in the whole build; 396 internal links, 0 broken (Phase 3). |
| Demo chat-bot script and its 404 audio files (K-05) | Done | 0 third-party scripts in the build. |
| Five service links go to `#` (K-12) | Done | Four service pages, each linked from nav, homepage and footer. The fifth ("Anything") has no page of its own; the homepage, service, work, about and how-it-works pages all end with the contact form instead (11 of 15 pages). |
| Outsourcing essay, "save up to 60%" (K-14) | Done | 0 hits for "up to 60%". Copy now says what Kohlex does, using facts from the live site. |
| Clipped logo strip | Done | The new homepage has no logo strip. |
| Slow load: jQuery UI, 224 KB hero, 11 font families (K-11) | Done, numbers in Phase 5 | Homepage is 118 KB in 10 files, plus the fonts it uses (2 families, self-hosted). Old homepage: 6.2 MB. Load times get measured the same way on both sites in Phase 5. |

## Contact

| Audit item | Status | How I checked |
|---|---|---|
| Form doesn't deliver (K-01) | Done (demo) | Wired to Web3Forms. Tested in Chrome: the real Web3Forms server answered a request carrying a fake key; a success reply clears the form and thanks the visitor; a failure keeps their message and gives them the email address. 14 December 2026: real access key for ku3@kohlex.com put in `web/.env` (git-ignored); a contact-form test from localhost:5100 got `success: true` from Web3Forms. Free plan accepts browser posts only, so server-side calls are refused. Before going live, change the form's Website URL in the Web3Forms dashboard from `localhost` to the real domain. |
| Send a test enquiry and confirm it arrives | Waiting | Needs the key above. |
| Delivery log and failure alert | Partly | The visitor always sees whether it sent; failed sends are recorded as an analytics event. I have not checked what history Web3Forms keeps on its side. |
| Visible "[recaptcha]" text (K-03) | Done | 0 hits for "recaptcha" in the build. A hidden honeypot field catches bots instead; tested: a bot-filled form sends nothing. |
| "Complaince" typo | Done | 0 hits. |

## Other pages

| Audit item | Status | How I checked |
|---|---|---|
| Capabilities page shows blog posts (K-04) | Done | Printable one-page capability statement. |
| e-NDA blank, Accept disabled (K-07) | Done for the demo | Consent, read, sign; signature must match the name. Signing sends name, title, company, email, signature and UTC time to the inbox. **The agreement text is a placeholder until Kohlex sends its NDA.** |
| "Countersigned in four hours" promise | Done | Removed; the confirmation makes no time promise. |
| Gallery captions are filenames (K-13) | Done | 8 images with real descriptions as alt text and captions. |
| 6–8 case studies (K-13 / C-02) | Waiting | 3 marked placeholders. Needs real projects from Kohlex. |
| Oversized images | Done | Work images are 15–25 KB each. They are also small (220×150): larger originals needed. |
| "Landing Page" title on the brochure | Done | /info-brochure/ forwards to the capability statement. |
| 301 map for the 18 legacy URLs | Done | 5 keep their path; the other 13 forward. The static preview uses page-level forwards; real 301s get set on the host at launch. |

## Not done, and why

- **Six service pages**: the live site offers four, so there are four. Two more need Kohlex to say what they are.
- **AI capability section** and **Careers page**: no source content on the live site. Writing them would mean inventing claims.
- **kohlex.ai items (K-15)**: separate site, outside this demo.
