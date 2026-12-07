# Kohlex Web Estate — Ownership Takeover Questionnaire

**Purpose:** everything required before committing to own kohlex.com (and finish kohlex.ai) end-to-end.
**Audience:** management + the incumbent IT / web vendor.
**Rule of thumb:** if a row cannot be answered with a *credential, a document, or a name*, it is a risk — not a detail.

Companion to: `Kohlex-Gap-Review.html` (17 findings, audited 2026-08-07).

---

## How to use this

Three tiers. Do not accept ownership until Tier 1 is 100% closed.

| Tier | Meaning | Gate |
|---|---|---|
| **T1 — Blocking** | Cannot operate or repair the site without it | Must be closed *before* accepting ownership |
| **T2 — Required** | Needed to complete Phase 0–2 of the roadmap | Close within 2 weeks of takeover |
| **T3 — Desirable** | Improves quality/speed, workaroundable | Close before launch |

For every credential: ask for **transfer of ownership**, not shared access. A password that the vendor can revoke is not ownership.

---

## A. Domains & DNS — T1

1. Who is the **registrant of record** for `kohlex.com`, `kohlex.ai`, and any other Kohlex domains (`.in`, `.co`, defensive registrations)? Is the registrant Kohlex the legal entity, or an individual/vendor?
2. Which registrar holds each domain? Provide registrar login + the account's recovery email and phone.
3. Expiry dates for each domain. Is auto-renew on? Whose card is it billed to?
4. Are the domains locked (`clientTransferProhibited`)? Who can provide the **EPP/auth code**?
5. Where is **DNS hosted** (registrar, Cloudflare, host)? Provide DNS panel access and a current full zone export.
6. Full inventory of **subdomains** in the zone — including anything pointing at old staging, mail, or third-party tools.
7. Is there anything else running on these domains we don't know about (staging site, old portal, client FTP, intranet)?

## B. Hosting & infrastructure — T1

8. Who is the hosting provider for kohlex.com? Plan type, region, and control panel URL + credentials.
9. Is hosting billed to Kohlex directly, or resold through the vendor? If resold — can it be migrated out, and what's the notice?
10. Provide **SFTP/SSH** access and **database** credentials (host, name, user).
11. What is the PHP version, MySQL version, and WordPress version currently running?
12. Is there a **staging environment**? If not, is there budget/permission to create one?
13. What **backup** regime exists — frequency, retention, where stored, and when was a restore last *tested*?
14. Who holds the **SSL certificate** — auto-renewing (Let's Encrypt) or purchased? Expiry?
15. Is there a WAF/CDN in front (Cloudflare, Sucuri)? Credentials?

## C. WordPress application — T1

16. Provide a **WordPress administrator** account for us, and a full list of existing admin users (we will audit and revoke).
17. Confirm the theme: **Avada** — is the licence key registered to Kohlex? Is it current? Provide the ThemeForest/Envato account.
18. Full **plugin inventory** with licence status: which are premium, which licences are active, who renews them, and what they cost annually.
19. Are there any **custom plugins, child-theme code, or hard-coded snippets** written by the vendor? Where is that source code, and who owns the IP?
20. Is the site under **version control** anywhere? Repo location and access.
21. Has the site ever been **compromised**? Any malware cleanup history?
22. Are there any hard-coded API keys or credentials in `wp-config.php` / theme files we should rotate?

## D. Email & form delivery — T1 (this is finding K-01)

23. Where does Kohlex email actually live — Google Workspace, Microsoft 365, cPanel mail? Admin access?
24. Is there an **SMTP relay** configured for the website (SendGrid, Postmark, SES, Workspace SMTP)? If yes, credentials. If no — confirm none has ever existed.
25. **Which mailbox was `/contact/` supposed to deliver to?** Has anyone been monitoring it?
26. Are SPF, DKIM and DMARC records published for kohlex.com? Provide current values.
27. **How many enquiries have been received via the website in the last 24 months?** (Expect: zero or unknown. Get it on record.)
28. Is there any CRM or inbox where historical leads were logged?

## E. Third-party services & scripts — T2

29. What is the **demo chat script** on the homepage (finding K-05)? Who installed it, is there a contract, and can it be deleted without breaking anything?
30. Is there a **reCAPTCHA** Google account with site keys for kohlex.com (finding K-03)? Credentials?
31. Any other embedded third parties: live chat, booking, newsletter, heatmaps, ad pixels? Provide the accounts.
32. Are there any active **annual subscriptions** tied to the website we would inherit? Provide the list with renewal dates and amounts.

## F. Analytics, SEO & marketing — T2

33. Provide access to the **Google Analytics** account (currently Universal Analytics, dead since July 2023 — finding K-08). Does a GA4 property exist at all?
34. Is there a **Google Search Console** property? Who is the verified owner?
35. Is there a **Google Business Profile**, Google Ads account, or Bing Webmaster?
36. Has anyone got **historical traffic data** from before July 2023 — exported, or still in the UA account? (This is our only possible baseline.)
37. Any past SEO work, paid campaigns, or backlink building we should know about? Any manual penalties?
38. Who owns the Kohlex **LinkedIn / social** accounts, and are they linked to the site?

## G. Content, brand & IP — T2

39. Where are the **source files** for brand assets — logo (vector), colour palette, typography, brand guidelines?
40. The gallery holds 54 renders (finding K-13). **Who owns the IP on each?** Which are Kohlex-owned vs client-owned vs under NDA?
41. **Which clients can be named publicly?** This is the long pole (decision 4 on the deck) — we need 6–8 clients to consent to case studies.
42. Are there existing client contracts with **publicity/logo-use clauses** we can rely on, or must each be asked individually?
43. Who is the internal **content owner** — who writes and approves copy? Who signs off on positioning?
44. Are there stock-photo licences in use that transfer with the site?
45. Is there any content on the site written or licensed by the vendor that would *not* transfer?

## H. kohlex.ai specifically — T1

46. **Who built kohlex.ai?** Internal team, agency, or freelancer? Is it finished-to-contract or abandoned mid-build?
47. What is it built in — framework, CMS, hosting platform? Provide repo access and deploy credentials.
48. Is the **source code owned by Kohlex** (work-for-hire / IP assignment signed), or licensed?
49. Is there a design system / Figma file behind it? Provide access.
50. What was the **original scope and budget**, and what remains undelivered? Is there money still owed or unspent?
51. Who can turn off the production debug overlay today (finding K-15, 15 minutes of work)?
52. Is there a CMS behind it, or is content hard-coded? *(This determines whether Kohlex can self-serve content after launch.)*
53. Is there any authentication/portal work behind `/login` — real, or a placeholder?

## I. Vendor relationship & commercial — T1

54. Is there a **written contract or MSA** with the incumbent web vendor? Provide it.
55. What is the current **retainer or spend**, and what does it cover?
56. What is the **notice period** to terminate, and are there exit fees?
57. What deliverables are **contractually owed but undelivered**?
58. Does the contract contain an **IP assignment clause**? If not, who owns the site as built?
59. Will the vendor cooperate with handover, or should we plan for a cold migration?
60. Who at Kohlex is the vendor's **day-to-day contact**, and who signs off on their invoices?

## J. Security, compliance & legal — T2

61. Is there a **cookie/consent banner** obligation (EU/UK traffic, CCPA)? Currently none exists.
62. Is there a **privacy policy** and terms of use, and are they current and legally reviewed?
63. What is the position on **ITAR / export control** for client work shown publicly? Who approves what can be shown?
64. Does Kohlex have a security posture statement (ISO 27001, SOC 2, NDA templates) that the site should reflect?
65. Who is the legal owner of the **e-NDA process** (finding K-07)? Which e-signature vendor, if any, is approved?
66. Any accessibility obligations by jurisdiction or client contract (WCAG / ADA / EN 301 549)?

## K. Decision rights & people — T1

67. **Who is the single accountable owner** of the web estate after handover? (Slide 28: "it needs an owner and a decision.")
68. Who approves: positioning, budget, brand, legal copy, client-name usage? Name a person per item.
69. What is the **approved budget and timeframe**? Does it cover the 8-week roadmap, or Phase 0 only?
70. Who inside Kohlex will supply engineering subject-matter input for the six service pages?
71. What is the decision **turnaround expectation** — can we get sign-off within 48 hours, or is it a monthly committee? *(This is the single biggest schedule risk.)*
72. Are there any planned business events — rebrand, funding, M&A, new service launch — that should shape the site?

## L. Business context we still lack — T2

73. What are the **actual six service lines** Kohlex sells in 2026, in priority order?
74. Who is the **target buyer** — job title, industry, geography, deal size?
75. What is the real **engagement model and pricing** (T&M, fixed, dedicated team, minimum size)?
76. Where do leads *actually* come from today, if not the website? (Referral, outbound, LinkedIn?)
77. Who are the **named competitors** we lose to, and on what?
78. Is the AI/agentic engineering work in the public GitHub org **approved to be marketed**, and by whom?
79. What is the careers/recruiting requirement (Hyderabad hiring) the site must support?

## M. Account recovery & named contacts — T1

80. For **every** account being handed over (registrar, DNS, hosting, WordPress, mail, Google, third-party services): is **MFA/2FA** enabled, and on whose device or authenticator app? Provide backup/recovery codes, or re-enrol MFA against a Kohlex-controlled identity before handover.
81. What are the **recovery email and recovery phone** on each account? Flag any that point at a personal address, a departed employee, or the vendor's own domain — those must be changed at handover, not after.
82. Are any accounts secured by a **shared mailbox or alias** (e.g. `admin@`, `it@`)? Who currently receives mail sent to it?
83. For each supplier (host, registrar, mail provider, licensed plugins): who is the **account holder of record**, and is there a named account manager, support contact, or customer reference number? *(Support will not act on a request from someone who is not the account holder.)*
84. Who is the vendor-side **technical contact** for the 30-day cooperation window — name, email, phone, working hours?
85. Which **individuals outside the vendor** have ever held access — freelancers, ex-employees, a one-off agency? List them so access can be revoked and their knowledge captured.
86. Who at Kohlex is the **single day-to-day approver** for operational changes (content, takedowns, fix sign-off), and who is their deputy when they are unavailable? *(Distinct from Q68, which covers strategic approvals.)*

---

## Minimum set to say "yes, I'll own it"

Do not accept ownership until these ten are in hand:

- [ ] Domain registrar access for kohlex.com **and** kohlex.ai, with registrant confirmed as Kohlex
- [ ] DNS control (zone export + panel login)
- [ ] Hosting control panel + SFTP + database credentials
- [ ] WordPress admin account issued to us, and full admin-user list
- [ ] Avada + premium plugin licences confirmed transferable and current
- [ ] Mail/SMTP answer: where website mail is meant to go, and admin access to it
- [ ] kohlex.ai source repo + deploy access, with IP ownership confirmed in writing
- [ ] Vendor contract, notice period, and IP assignment clause reviewed
- [ ] Named accountable owner at Kohlex + named approvers for positioning/brand/legal
- [ ] Approved budget and decision turnaround commitment
- [ ] MFA re-enrolled and recovery email/phone changed to Kohlex-controlled contacts on every account
- [ ] Named day-to-day approver at Kohlex (plus deputy) and a named technical contact at the vendor

## Red flags — escalate immediately if any is true

- Domain registrant is an individual or the vendor, not Kohlex Ltd
- No IP assignment in the vendor contract → the site as built may not be Kohlex's to modify
- kohlex.ai source code is not retrievable, or was built on a proprietary/no-export platform
- Hosting is resold by the vendor with no migration path
- No backups, or backups never restore-tested
- No client consent path for case studies → the 8-week roadmap cannot hold
- Admin accounts exist for people who left the company

## Handover artefacts to demand at sign-off

1. Credential handover sheet (transferred, not shared), signed
2. Full site backup: files + database, restored and verified by us on staging
3. DNS zone export
4. Licence register with renewal dates and costs
5. Plugin/theme inventory with custom-code locations
6. kohlex.ai repo, design files, and deploy runbook
7. Written confirmation of IP ownership for all site code, design and content
8. List of every third-party account touching the web estate, with ownership transferred
9. 30-day cooperation window from the outgoing vendor for questions
10. Signed statement that no other live Kohlex web property exists outside this inventory
