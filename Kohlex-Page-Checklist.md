# Kohlex website — page-by-page checklist

Source: Kohlex-Gap-Review.html (audit of 7 August 2026). IDs in brackets: K = finding, A/B/C/D = fix.

## Every page (header, footer, sitewide)

- [ ] Fix the header phone link: shows 800.656.1952 but dials 800-830-5517 (K-06 / A-04, 20 min)
- [ ] Make the footer copyright year dynamic instead of "2021" (K-10 / A-06, 30 min)
- [ ] Fix the "Mechnical Engineering" typo in the nav (K-16 / A-06)
- [ ] Footer "Publications" link points at /books_old/ — fix or remove (K-16)
- [ ] Replace dead Universal Analytics with GA4 + Search Console, track form submit and call click (K-08 / A-07, 3 h)
- [ ] Add a meta description, title and Open Graph tags to every page (K-09 / C-10)
- [ ] Give the mobile menu button an accessible name so it works for screen readers and keyboard (K-17 / D-01)
- [ ] Check mobile layout at 375px on each page (K-17)

## Homepage

- [ ] Hero "consultation" button has no link — point it at /contact/ (K-02 / A-02, 30 min)
- [ ] Footer CTA points at # — point it at /contact/ (K-02 / A-02)
- [ ] Remove the demo chat-bot script and its two 404 audio files (K-05 / A-05, 30 min)
- [ ] All five service links (Industrial Design, Mechanical, IOT, Electrical, "Anything") go to # — link them to real service pages (K-12 / C-01)
- [ ] Rewrite the body copy: drop the outsourcing essay and "save up to 60%", say what Kohlex does (K-14 / B-01)
- [ ] Fix "doesn'tmean" in the pull-quote (K-16 / A-06)
- [ ] Fix the clipped logo strip
- [ ] Cut load time (5.4 s): jQuery UI from CDN, 224 KB hero image, 11 font families (K-11)

## Contact (/contact/)

- [ ] Fix form delivery: set up SMTP relay, delivery log and failure alert (K-01 / A-01, 4 h)
- [ ] Send a test enquiry afterwards and confirm it arrives
- [ ] Remove the visible "[recaptcha recaptcha-5]" text — install and key reCAPTCHA v3, or use a honeypot (K-03 / A-03, 1 h)
- [ ] Fix the "Complaince services" typo (K-16 / A-06)

## Capabilities (/capabilities/)

- [ ] Page shows blog posts — replace with a one-page capability statement: what we deliver, tools, standards (K-04 / A-09, 6 h)

## e-NDA (/e-nda/)

- [ ] Agreement body is blank and Accept stays disabled — build a working e-NDA with e-signature (K-07 / C-06, 3 days)
- [ ] Interim: remove the "countersigned in four hours" promise or point to email until it works

## Gallery (/kohlex-gallery/)

- [ ] Replace filename captions like "1_03_A" with real captions (K-13)
- [ ] Add 6–8 case studies: client, problem, outcome (K-13 / C-02)
- [ ] Rebuild the portfolio with filters; add software / electronics / AI work, not just old renders (K-13 / C-04)
- [ ] Compress oversized images and add alt text

## Info brochure (/info-brochure/)

- [ ] Page title reads "Landing Page" — give it a real title (K-16)

## kohlex.ai

- [ ] Turn off the debug outline overlay ("Container 2.0: Placeholder") in production (K-15 / A-08, 15 min)
- [ ] 25 of 26 links go to # — wire them up (K-15)
- [ ] Logo wall shows digits 1–12 — replace with real logos or remove (K-15)
- [ ] /work is empty — add the case studies (K-15)

## Pages that don't exist yet

- [ ] Six service pages (C-01)
- [ ] AI capability section
- [ ] Trust page: IP ownership, data handling, export control / ITAR, security
- [ ] Engagement models / how a project starts
- [ ] Careers page
- [ ] 301 redirect map for all 18 legacy kohlex.com URLs (if .com is redirected to .ai)
