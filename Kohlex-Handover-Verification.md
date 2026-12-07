# kohlex.com — Handover Verification & Outstanding Questions

**Prepared by Kohlex · 14 August 2026**
**Companion to `Kohlex-Handover-Essentials.md` — that document is unchanged. This one supersedes it for
day-to-day use.**

---

## What this document is

Before coming back to you, we did our own investigation of kohlex.com using publicly available
information only — public WHOIS records, public DNS records, the public technology profile of the
site, and the site's own public TLS certificate. We did not attempt to access, log into, or test
anything private.

That investigation answered a meaningful number of the questions we had originally sent you. So
rather than ask you the same things again, this document does two things:

1. **Section A — what we already believe we know.** Each item states what we found, where we found
   it, and when. All we need from you is a **tick to confirm**, or a correction if we have it wrong.
   These should take you minutes, not hours.

2. **Section B — what we still genuinely cannot see from outside.** Credentials, ownership, billing,
   history and intent are invisible from public records. These are asked in full, with the reason we
   need each one.

**Section C** lists the new questions our research raised — things we did not know to ask before.

**Section D** flags two dates that need an answer this week regardless of anything else.

Nothing here is a criticism. Public records only ever tell half the story, and several of our
findings may have a perfectly ordinary explanation you can give us in one line. Where we are wrong,
please just say so — a correction is as useful to us as a confirmation.

### How to reply

| Mark | Meaning |
|---|---|
| **✅** | Correct as stated — nothing further needed |
| **✏️** | Not correct — your correction written alongside |
| **📎** | Correct, and the credential/document is attached or sent separately |
| **❌** | Does not exist / never existed |

*"There is none" and "I don't know" are both perfectly good answers, and far more useful to us than
silence. A blank line is the only answer we cannot work with.*

---

# SECTION A — Findings for you to confirm

*We believe each of the following is true. Please tick, or correct.*

## A1. The domain name

**A1.1 — The registrar is GoDaddy.com, LLC.**
Public WHOIS record for kohlex.com, retrieved 14 August 2026. IANA registrar ID 146; registry domain
ID `1619383493_DOMAIN_COM-VRSN`; abuse contact `abuse@godaddy.com`, +1-480-624-2505.
> *Answers Essentials 1.1 (the "which registrar" half). We still need the account access itself — see B1.1.*

**Your confirmation:** ☐ ✅ ☐ ✏️ ______________________________

**A1.2 — The domain was first registered on 7 October 2010 and expires on 7 October 2026.**
Public WHOIS, 14 August 2026. Record last updated 8 October 2025.
> *Answers the "when does it expire" half of Essentials 1.2. **This is 54 days from today** — see Section D.*

**Your confirmation:** ☐ ✅ ☐ ✏️ ______________________________

**A1.3 — DNS is hosted at GoDaddy, on nameservers `ns09.domaincontrol.com` and `ns10.domaincontrol.com`.**
Public WHOIS and live DNS lookup, both 14 August 2026. It is *not* on Cloudflare or a third-party DNS
provider.
> *Answers Essentials 1.3 (the "where" half). We still need panel access and a full zone export — see B1.3.*

**Your confirmation:** ☐ ✅ ☐ ✏️ ______________________________

**A1.4 — The domain is registered behind the "Domains By Proxy, LLC" privacy service, so the true
registrant is not publicly visible.**
Public WHOIS, 14 August 2026 — registrant, admin and technical contacts all show "Registration
Private", Domains By Proxy, 100 S. Mill Ave, Tempe, Arizona.
> *This is a normal, sensible privacy setting and not a problem in itself. But it means we **cannot verify from
> public record that Kohlex Ltd is the underlying registrant.** That confirmation now has to come from
> you in writing — see B7.1.*

**Your confirmation:** ☐ ✅ ☐ ✏️ ______________________________

**A1.5 — The domain carries a full registrar lock: `clientTransferProhibited`, `clientUpdateProhibited`,
`clientDeleteProhibited`, `clientRenewProhibited`. DNSSEC is not enabled ("unsigned").**
Public WHOIS, 14 August 2026.
> *The locks are good practice and we are not asking for them to be removed casually. But they mean a
> transfer to a Kohlex-controlled account cannot happen without the registrar login and an EPP/auth
> code — see B1.1 and C2.*

**Your confirmation:** ☐ ✅ ☐ ✏️ ______________________________

**A1.6 — Apart from `www`, no common subdomain of kohlex.com currently resolves.**
Live DNS sweep, 14 August 2026, covering `www`, `blog`, `staging`, `dev`, `test`, `old`, `mail`,
`webmail`, `ftp`, `cpanel`, `portal`, `intranet`, `shop`, `api`, `vpn`, `remote`, `autodiscover`,
`direct`, `origin`. Only `www.kohlex.com` answered, and it points at the same address as the main site.
> *Partly answers Essentials 1.5. It is good news — it suggests no forgotten staging site is sitting
> exposed. But a sweep only finds names we can guess. See B1.5 and C9.*

**Your confirmation:** ☐ ✅ ☐ ✏️ ______________________________

---

## A2. Hosting and what sits in front of the site

**A2.1 — kohlex.com is served from IP address 192.124.249.159, which belongs to Sucuri (AS30148),
registered in Menifee, California. Sucuri is a website firewall and reverse-proxy service.**
Live DNS lookup and public hosting lookup, both 14 August 2026.
> *This substantially answers Essentials 2.7 — **yes, there is something sitting in front of the site.**
> It also means the address the world sees is the firewall, not the actual server, so the real hosting
> provider is deliberately hidden from public view. We therefore still have to ask you who the actual
> host is — see B2.1 — and who owns the Sucuri account — see C6.*

**Your confirmation:** ☐ ✅ ☐ ✏️ ______________________________

**A2.2 — That firewall is actively filtering traffic. Requests to https://kohlex.com/ from a
non-browser client are refused with HTTP 403 Forbidden.**
Live HTTP request, 14 August 2026. The site loads normally in an ordinary browser.
> *We are not flagging this as a fault — blocking automated traffic is exactly what the service is for.
> We raise it because the same rule can also block Google's crawler, uptime monitors and link-checking
> tools, which is directly relevant to the broken-link work. We need to be able to see and adjust that
> policy. See C11.*

**Your confirmation:** ☐ ✅ ☐ ✏️ ______________________________

**A2.3 — The site is built on WordPress, and has been since at least November 2013.**
Public technology profile of kohlex.com, data current to July 2026.
> *Confirms the platform assumption behind the whole Essentials document. We are **not** proposing to
> change it. The PHP, MySQL and WordPress version numbers are not publicly visible — see B2.4.*

**Your confirmation:** ☐ ✅ ☐ ✏️ ______________________________

**A2.4 — The hosting signature changed around September 2023, and the previous arrangement
(recorded as dedicated / shared / VPS hosting) ended around February 2021.**
Public technology profile history, data current to July 2026.
> *We read this as the site having moved host at least once. We would like to know what moved, when,
> and whether anything was left behind at the old provider — see C7.*

**Your confirmation:** ☐ ✅ ☐ ✏️ ______________________________

**A2.5 — The SSL certificate is a purchased GoDaddy certificate (issuer: "Go Daddy Secure
Certificate Authority - G2"), issued 20 September 2025 and expiring 20 October 2026. It covers
`kohlex.com` and `www.kohlex.com`.**
Live TLS certificate inspection, 14 August 2026.
> *Answers most of Essentials 2.6. Two things follow: it is **paid, not free auto-renewing Let's
> Encrypt**, so somebody is buying it and that somebody needs to keep buying it; and it expires
> 20 October 2026 — thirteen days after the domain. See Section D.*

**Your confirmation:** ☐ ✅ ☐ ✏️ ______________________________

---

## A3. Email and the contact form — the most important section

**A3.1 — Kohlex email runs on Google Workspace.**
Live DNS MX lookup, 14 August 2026: `aspmx.l.google.com` and the four `alt*.aspmx.l.google.com`
servers, which are Google Workspace's mail servers.
> *Answers Essentials 4.1 (the "which platform" half). We still need admin access — see B4.1.*

**Your confirmation:** ☐ ✅ ☐ ✏️ ______________________________

**A3.2 — SPF, DKIM and DMARC are all published for kohlex.com. The current values are:**

| Record | Value found (14 August 2026) |
|---|---|
| SPF | `v=spf1 include:_spf.google.com ~all` |
| DKIM | Selector `google._domainkey` — valid 2048-bit RSA key published |
| DMARC | `v=DMARC1; p=reject; sp=reject; pct=100; rua=mailto:dmarc@kohlex.com; ruf=mailto:report@kohlex.com` |

> *This fully answers Essentials 4.4, and we no longer need to ask it. Somebody set this up
> competently — DMARC at `p=reject` with `pct=100` is a strict, well-configured policy.*

**Your confirmation:** ☐ ✅ ☐ ✏️ ______________________________

**A3.3 — Taken together, those three records mean that any email the website sends *directly from
the web server* is rejected outright by Gmail and Outlook — not sent to junk, rejected.**

Our reasoning, which we would genuinely like you to check:

- The SPF record authorises **Google's mail servers only**. It contains no `include:` for SendGrid,
  Amazon SES, Mailgun, Postmark, or any other relay, and no `ip4:` entry for a web server.
- The DMARC policy is `p=reject` at `pct=100` — meaning if a message fails both SPF and DKIM
  alignment, the receiving mail system is instructed to **reject 100% of it**, not to quarantine it.
- WordPress's built-in mail function sends directly from the web server, which is not in that SPF
  record and cannot DKIM-sign as kohlex.com.
- Therefore, unless a relay is configured inside WordPress that we cannot see from outside, contact
  form mail addressed *from* kohlex.com would fail authentication and be rejected at the recipient's
  end — silently, as far as the website is concerned.

> *If this is right, it is a complete and sufficient explanation for enquiries never arriving, and it
> also tells us the fix. If it is wrong — because there is an SMTP relay configured inside WordPress,
> or the form sends from a different domain — then telling us so is the single most valuable answer in
> this entire document. See B4.2.*

**Your confirmation:** ☐ ✅ ☐ ✏️ ______________________________

**A3.4 — There is no SMTP relay authorised at DNS level for this domain.**
Derived from the SPF record above, 14 August 2026.
> *Effectively answers Essentials 4.2, but only at the DNS layer. A relay could still be configured
> inside WordPress and simply be failing SPF — which would produce exactly the symptoms we see. We
> need you to confirm which of the two situations is true. See B4.2.*

**Your confirmation:** ☐ ✅ ☐ ✏️ ______________________________

**A3.5 — Two mailboxes are already receiving DMARC failure reports: `dmarc@kohlex.com` and
`report@kohlex.com`.**
Taken from the `rua=` and `ruf=` fields of the live DMARC record, 14 August 2026.
> *These mailboxes have been collecting a daily record of every message that failed authentication
> while claiming to be from kohlex.com — which, if A3.3 is right, includes every lost contact form
> enquiry. **This is potentially the evidence trail for the entire problem.** See C10.*

**Your confirmation:** ☐ ✅ ☐ ✏️ ______________________________

---

## A4. What is installed on the site

**A4.1 — The contact form is Contact Form 7, and it has been on the site continuously since
January 2014. It is still present as of July 2026.**
Public technology profile, data current to July 2026.
> *Answers part of Essentials 3.3 and tells us exactly which form plugin to test against.*

**Your confirmation:** ☐ ✅ ☐ ✏️ ______________________________

**A4.2 — No CAPTCHA or spam-protection service has been detected on the site since December 2020.**
Public technology profile: a CAPTCHA/bot-detection service ran from November 2013 to December 2020, a
second from August 2020 to December 2020, and an earlier CAPTCHA plugin from February to December
2014. Nothing has been detected since.
> *This substantially answers Essentials 5.2 — we now expect the answer to be "there is no reCAPTCHA
> account any more". Please confirm, because a Contact Form 7 installation whose CAPTCHA keys were
> removed or left half-configured is one of the classic causes of a form that silently refuses every
> submission.*

**Your confirmation:** ☐ ✅ ☐ ✏️ ______________________________

**A4.3 — The following are currently detected on the site (last seen July 2026):**

| What | Category | First detected |
|---|---|---|
| WordPress | Content management system | Nov 2013 |
| Contact Form 7 | Contact form | Jan 2014 |
| Yoast SEO | SEO | Oct 2022 |
| Google Tag Manager | Tag management | Dec 2015 |
| A Google Analytics tag | Analytics | Nov 2013 |
| HubSpot | CRM / marketing automation — **paid** | Jan 2017 |
| Apollo.io | B2B sales data — **paid** | Jun 2024 |
| Zoom (live chat / video) | Chat & conferencing — **paid** | Jun 2020 |
| A page-builder addon stack | Page builder (consistent with Avada/Fusion) | Oct 2022 |
| A caching / performance plugin | Performance | Dec 2022 |
| A privacy / cookie-consent tool | Privacy compliance | Jun 2024 |
| A team messaging platform | Internal communications — **paid** | Jan 2023 |
| A website security / bot-detection service | Security — **paid** | Dec 2025 |
| WP PageNavi, WordPress Carousel, Font Awesome, Google Fonts, Sitelinks Search Box | Widgets & assets | 2013–2022 |

> *This gets us a long way into Essentials 3.3 and 5.3. Please treat it as our first draft of the
> inventory and correct it — public detection tools see what loads in the browser, so they miss
> anything server-side and occasionally report something that was removed but left a trace. What we
> cannot see at all is **which of these are paid, whose account they sit in, and who renews them.**
> See B3.3 and B5.4.*

**Your confirmation:** ☐ ✅ ☐ ✏️ ______________________________

**A4.4 — The homepage chat widget appears to be Zoom, present since June 2020. An earlier, different
live-chat platform ran from January 2014 to April 2019 and is gone.**
Public technology profile, data current to July 2026.
> *Partly answers Essentials 5.1. We still need to know whose Zoom account it is and whether there is a
> contract behind it before we touch it. See B5.1.*

**Your confirmation:** ☐ ✅ ☐ ✏️ ______________________________

**A4.5 — The estimated cost of the paid technology detected on the site is in the order of
$3,800+ per month.**
Public technology profile estimate, July 2026. This is a modelled figure, not a bill.
> *We quote it only to explain why Essentials 5.4 matters so much. We are not treating it as accurate —
> please replace it with the real list. See B5.4.*

**Your confirmation:** ☐ ✅ ☐ ✏️ ______________________________

**A4.6 — Several tracking tools were installed in the past and have since been removed.**
Public technology profile: CrazyEgg (ended July 2020), Lead Forensics (ended October 2015), Leadin
(ended May 2017), Whois Visiting (ended November 2017), Google Conversion Tracking (ended October
2015), and an older live-chat platform (ended April 2019).
> *We list these so nobody is surprised by leftover code or a dormant billing relationship. If any of
> these accounts still exist and are still being charged, we would like to know. See B5.4.*

**Your confirmation:** ☐ ✅ ☐ ✏️ ______________________________

---

## A5. Analytics and search

**A5.1 — A Google site-verification record is published on the domain:
`google-site-verification=qDyMyhhKFoT35ItzcbaqfecOM9IDMvPQeVC9Kg4O08Y`.**
Live DNS TXT lookup, 14 August 2026.
> *This tells us that **some** Google property — most likely Google Search Console, possibly Google
> Workspace — has been verified against kohlex.com by someone. That partly answers Essentials 6.2: the
> property probably exists. What we cannot see is **whose Google account holds it**, and that is the
> part we need. See B6.2.*

**Your confirmation:** ☐ ✅ ☐ ✏️ ______________________________

**A5.2 — A Google Analytics tag has been present on the site since 2013, but the specific Universal
Analytics signatures were last detected in September 2015. Google Tag Manager has been present since
December 2015.**
Public technology profile, data current to July 2026.
> *This narrows Essentials 6.1 but does not close it. We still cannot tell from outside whether a
> **GA4** property exists and is collecting, or whether the tag on the page is firing into a property
> that no longer receives data. Since Universal Analytics stopped collecting in July 2023, this
> determines whether there is any traffic data at all for the last three years. See B6.1.*

**Your confirmation:** ☐ ✅ ☐ ✏️ ______________________________

---

# SECTION B — Questions we still need answered

*None of the following can be discovered from outside. Each one blocks a specific piece of work.*

## B1. Domain and DNS

**B1.1** We know the registrar is GoDaddy (A1.1) and that the domain is transfer-locked (A1.5). Please
provide the GoDaddy account login, or transfer the domain into an account we control — which will
require you to unlock it and supply the EPP/auth code.
> *Why: knowing who the registrar is does not let us do anything. Without the account we cannot renew
> the domain, change DNS, reissue the certificate, or stop it lapsing.*

**B1.2** Is auto-renew switched on for the domain, and whose payment card is it billed to? Is that
card still valid?
> *Why: A1.2 tells us the expiry date but not whether anyone is paying it. An expired card on a domain
> that renews in eight weeks takes the website and all company email down on the same day. See Section D.*

**B1.3** Please provide access to the GoDaddy DNS panel and a full export of the current zone.
> *Why: we have reconstructed the public records ourselves (A1.3, A3.2, A5.1), but a zone file contains
> internal and non-public records we cannot see — verification records, service endpoints, old entries.
> We need the complete picture before we change anything.*

**B1.4** For **every** account you hand over (registrar, DNS, hosting, Sucuri, WordPress, Google
Workspace, HubSpot, and any other): is two-factor authentication switched on, whose phone or
authenticator app receives the codes, and what email address and phone number are set as the
account's recovery contacts? Where 2FA sits on a personal device, please move it to a
Kohlex-controlled address or app before handover, and send us any backup/recovery codes.
> *Why: **this is the single most common way a handover fails**, and nothing in our research can touch
> it. A password on its own is not access — if the login asks for a code that goes to a phone we do not
> have, or the "forgot password" link mails someone who has left, we are locked out even though we hold
> the password. Please check this one item for every account before sending anything.*

**B1.5** Our sweep found no staging, blog or admin subdomain (A1.6) — but it could only test names we
guessed. Are there any others, including names that would not be obvious? And is there anything
running on the domain that is not a website at all: an FTP area, a mail-only host, a service endpoint?
> *Why: forgotten sub-sites are the most common source of security breaches and of Google showing old,
> wrong pages. We need the full list so nothing is left unattended.*

## B2. Hosting

**B2.1** Sucuri sits in front of the site and hides the real server (A2.1). **Who is the actual hosting
provider behind it?** Please give the plan, the region, the control-panel address and the login.
> *Why: this is the single biggest gap left in our research. It is where the website's files and
> database actually sit, and no repair of any kind is possible without it.*

**B2.2** Is hosting paid by Kohlex directly, or bought through you and resold? If resold, can it be
moved into a Kohlex account, and what notice is needed?
> *Why: if the account is in your name we can be locked out at any time. It needs to be in Kohlex's own
> name so the site is genuinely ours to maintain.*

**B2.3** Please provide SFTP or SSH access, and the database details (host, database name, username,
password).
> *Why: some fixes — broken theme code, a stuck plugin, a corrupted page — can only be done at file and
> database level, not from inside WordPress. It is also the only way to see the mail configuration that
> would settle A3.3 one way or the other.*

**B2.4** We know it is WordPress (A2.3) but not the versions. What PHP, MySQL and WordPress versions
are currently running?
> *Why: old versions are the number-one cause of both hacks and "the site broke when we updated
> something". We need to know what we are starting from before we touch anything.*

**B2.5** Are backups being taken? How often, kept how long, stored where — and has a restore ever
actually been tested?
> *Why: before changing anything on a live site we must be able to put it back. An untested backup is
> not a backup, and none of this is visible from outside.*

**B2.6** Who buys and renews the GoDaddy SSL certificate identified in A2.5, and is that renewal
automatic?
> *Why: it is a **paid** certificate expiring 20 October 2026. Unlike a free auto-renewing certificate,
> it will not renew itself if nobody pays. When it lapses, every visitor sees a red "not secure"
> warning and most simply leave.*

## B3. Inside WordPress

**B3.1** Please create an **Administrator** account for us, and send the full list of existing admin
users.
> *Why: this is how we edit pages, fix links and update content. The existing list matters because
> accounts belonging to people who have left are a live security risk we will want to close — and no
> external research can ever reveal who holds a WordPress login.*

**B3.2** The page-builder signature we detected (A4.3) is consistent with Avada/Fusion Builder. Please
confirm the theme, and tell us whether the licence is registered to Kohlex, whether it is still valid,
and which Envato/ThemeForest account holds it.
> *Why: without a valid licence we cannot download theme updates or get support — so we cannot fix
> theme-level bugs or keep the design working on new browsers. Licence status is never publicly visible.*

**B3.3** Please correct and complete the plugin inventory in A4.3, marking which are paid, whether the
licence is active, who renews it, and the annual cost.
> *Why: our list is what a browser can see. It misses everything server-side and cannot see a single
> licence key. Paid plugins stop updating when a licence lapses, and broken plugins are a very common
> cause of broken pages and dead forms.*

**B3.4** Has any custom code been written for this site — a child theme, custom plugin, or snippets
pasted into theme files? Where is it, and does Kohlex own it?
> *Why: custom code is completely invisible from outside and stays invisible until it breaks. If we do
> not know it exists, a routine update can take a page down and we will not know why. We also need
> written confirmation Kohlex owns it, so we are allowed to change it.*

**B3.5** Is the site's code kept in version control (GitHub, Bitbucket, GitLab)? If so, please give
access.
> *Why: it gives us the history of what changed and when, so we can undo a bad change safely instead of
> guessing.*

**B3.6** Has the site ever been hacked, defaced, or cleaned of malware? *(See also C8 — a security
service appears to have been added in December 2025, and we would like to know what prompted it.)*
> *Why: sites compromised once usually still have a back door left behind. If it has happened, we check
> for leftovers before doing anything else.*

**B3.7** Are there any passwords or API keys written directly into `wp-config.php` or theme files?
> *Why: these need to be changed at handover. Anything hard-coded stays valid for whoever has seen the
> files, even after every account password is changed.*

## B4. Email and the contact form

**B4.1** We know mail runs on Google Workspace (A3.1). Who holds Google Workspace **super-admin**
access, and can it be transferred to Kohlex?
> *Why: the website sends mail through this, and the DMARC evidence in A3.5 lives inside it. Without
> admin we cannot prove whether a contact form is or is not delivering.*

**B4.2** **This is the most important question in the document.** Is there an SMTP relay configured
*inside WordPress* — a plugin such as WP Mail SMTP, Post SMTP, or similar — pointing at SendGrid,
Amazon SES, Postmark, Google Workspace SMTP or anything else? If yes, please provide the account and
tell us which sending domain it uses. If none has ever existed, please say so explicitly.
> *Why: DNS says no relay is authorised (A3.4). If that means none exists, then WordPress has been
> sending mail directly and DMARC has been rejecting it — which explains everything. If instead a relay
> does exist inside WordPress but is not in the SPF record, the same rejection happens for a different
> reason and the fix is different. **We cannot tell which from outside, and the two need opposite
> repairs.** A one-line answer here saves us days.*

**B4.3** Which mailbox was the website's contact form supposed to deliver to, and has anybody been
checking it?
> *Why: we need one confirmed destination address to test against. Until we have it, we cannot tell a
> fixed form from a broken one — and no public record anywhere contains this.*

**B4.4** Roughly how many enquiries has the website produced in the last 24 months?
> *Why: it tells us whether the form has been broken all along, and gives us a baseline to prove the fix
> worked. If the answer is "none that we know of", that is itself an important answer and consistent
> with what we found in A3.3.*

**B4.5** Is there any CRM or inbox where historical website leads were logged? HubSpot has been on the
site since January 2017 (A4.3) — were enquiries ever flowing into it?
> *Why: if HubSpot captured leads the form did not deliver by email, there may be years of enquiries
> sitting in a system nobody is reading. That is worth checking before we conclude they were lost.*

## B5. Bolted-on services

**B5.1** The chat widget appears to be Zoom (A4.4). Who installed it, whose account is it on, is there
a contract behind it, and can it be removed without breaking anything?
> *Why: it currently appears to be a leftover. We want to either make it work properly or take it off —
> but not delete something that is under a paid contract, and account ownership is not publicly visible.*

**B5.2** Please confirm A4.2 — that there is no longer any reCAPTCHA or spam-protection account
registered for kohlex.com. If keys do still exist somewhere, please provide the Google account.
> *Why: if spam-protection keys are present but wrong or expired, the contact form silently refuses
> every submission. This is a common invisible cause of "nobody ever contacts us", and it interacts
> directly with B4.2.*

**B5.3** For each third-party service in A4.3 — HubSpot, Apollo.io, Zoom, the consent tool, the
messaging platform, the security service — please tell us which account it sits in and who administers
it.
> *Why: we can see that they are installed. We cannot see whose they are. Each of these can break a page
> or slow it down, and each needs an owner. We cannot maintain what we cannot log into.*

**B5.4** Please list every subscription attached to the website that we would be taking on, with
renewal dates and amounts — including any of the removed tools in A4.6 that may still be billing.
> *Why: so nothing lapses unnoticed and takes a working feature down with it, and so nothing keeps
> charging for a tool that was removed years ago. Our $3,800/month estimate in A4.5 is a guess and we
> would rather have your figures.*

## B6. Analytics and search visibility

**B6.1** Does a **GA4** property exist for kohlex.com, and is it collecting? Please give access to the
Google Analytics account, and to the Google Tag Manager container detected in A4.3.
> *Why: A5.2 tells us a tag is on the page but not whether anything is receiving the data. Universal
> Analytics stopped collecting in July 2023 — if nothing replaced it, the site has recorded nothing for
> three years and we cannot measure whether our fixes help.*

**B6.2** Who owns the Google account behind the verification record in A5.1, and is there a Google
Search Console property for kohlex.com?
> *Why: Search Console is where Google reports broken pages, indexing problems and search errors. It is
> our fastest route to every broken link on the site instead of hunting manually — and it is also where
> we would see whether the firewall in A2.2 is blocking Google's crawler.*

**B6.3** Do you hold any exported historical traffic data from before July 2023?
> *Why: it is the only "before" picture we will ever get. Once the old account closes, it is gone
> permanently and no research can recover it.*

**B6.4** Is there a Google Business Profile, Google Ads account, or Bing Webmaster account tied to the
site?
> *Why: these show wrong addresses and dead links publicly, and they are fixed in different places from
> the website itself.*

## B7. Ownership — are we allowed to change it?

**B7.1** Because the registration is behind a privacy proxy (A1.4), we cannot verify the registrant
from public record. Please confirm **in writing** that the underlying registrant of kohlex.com is
Kohlex the legal entity, and not an individual or your own company.
> *Why: this is now a documented gap rather than an assumption. If the domain is registered to an
> individual or to a vendor, Kohlex does not actually control its own address, and every other item in
> this document rests on sand.*

**B7.2** Is there a written contract or agreement covering the work done on kohlex.com? Please share it.
> *Why: it tells us what was agreed, what is still owed, and — most importantly — who owns the result.*

**B7.3** Does that agreement assign intellectual property in the website's code, design and content to
Kohlex? If not, who owns it today?
> *Why: this is the critical one. If the site's design or custom code is not Kohlex's property, we are
> not legally free to modify it, and we would need written permission before touching it.*

**B7.4** Can you confirm in writing that all theme, plugin and stock-image licences on the site are
transferable to Kohlex?
> *Why: some licences are tied to the buyer's account and do not move. If one does not transfer, we have
> to buy it again or replace that component — better to find out now than after it stops working.*

**B7.5** Was any content, photography, or design on the site created or licensed by you rather than
Kohlex, which would therefore *not* transfer?
> *Why: we need to know which items must be replaced rather than edited, so we do not leave Kohlex using
> something it has no right to.*

**B7.6** What notice period applies to ending the current arrangement, and are there any exit fees?
> *Why: so the handover is planned and clean, with no gap where nobody is looking after the site.*

**B7.7** Would you be willing to stay reachable for questions for 30 days after handover?
> *Why: there are always a handful of "why was it done this way" questions. Half an hour of your time
> saves us days of guesswork and protects the site from us breaking something we did not understand.*

## B8. People

**B8.1** For each supplier account — hosting, registrar, Sucuri, Google Workspace, HubSpot, and any
paid plugin or service: who is the account holder on record, and is there a named account manager,
support contact or customer reference number we can quote?
> *Why: when a server goes down or a licence is disputed, support will only talk to the account holder.
> Without that name we cannot open a ticket at the moment we most need one.*

**B8.2** Who at your end is our technical contact during handover, and what is the best way and time to
reach them?
> *Why: so questions during the transition go to a person rather than a shared inbox.*

**B8.3** Is there anyone who has been maintaining this site informally — a freelancer, a past employee,
an agency used for one job — who still holds access or knowledge?
> *Why: these people almost always still have logins nobody has revoked, and they are usually the only
> ones who know why something was built the way it was.*

**B8.4** Who at Kohlex has been your day-to-day contact, and who has signed off on your invoices?
> *Why: so we can pick up the thread internally rather than starting the relationship history from zero.*

---

# SECTION C — New questions our research raised

*These were not in our original document. We only knew to ask them because of what we found.*

**C1 — The domain expires on 7 October 2026, 54 days from today. Has it been renewed, or is a renewal
scheduled? Please confirm with a screenshot or receipt.**
> *Why: this is the highest-consequence item in the entire document, and it has a deadline. If it
> lapses, kohlex.com and every kohlex.com email address stop working the same day, and recovery gets
> progressively more expensive and less certain from that point.*

**C2 — The domain carries `clientTransferProhibited`. Who can unlock it and issue the EPP/auth code?**
> *Why: a transfer to Kohlex control is impossible without both. If the person who can do this is not
> reachable, we need to know now rather than at the point of transfer.*

**C3 — DNSSEC is not enabled. Was that a deliberate choice?**
> *Why: not a fault, and we are not asking you to change it. We ask because enabling it later without
> knowing the current setup can break DNS resolution entirely, so we want it on record.*

**C4 — There is a TXT record on the domain reading `ek525sk60m6k0rssm42jd4dami`. What service does it
verify?**
> *Why: it is a verification token for some third-party service we have not identified. Unidentified
> verification records mean some external service still has a claim on the domain — we need to know
> which, so it can be transferred or removed.*

**C5 — Are there any DNS records not visible in a public lookup that we should know about?**
> *Why: we reconstructed A, MX, TXT, SPF, DKIM and DMARC ourselves, but a zone can contain records we
> would never guess the name of. This is the gap B1.3 fills.*

**C6 — Who owns and pays for the Sucuri firewall account, and what is the real origin server address
behind it?**
> *Why: whoever controls Sucuri controls whether the site is reachable at all — it can be switched off
> from a dashboard we do not have. We also cannot work on a server whose address we do not know.*

**C7 — What changed around September 2023? The hosting signature of the site shifted at that point.**
> *Why: a host migration is the moment things get left behind — old files at the previous provider, DNS
> entries pointing at a server that no longer exists, a backup regime that quietly stopped. If a move
> happened, we want to know what came with it and what did not.*

**C8 — What happened around December 2025? A website security / bot-detection service appears on the
site from that date.**
> *Why: security tooling is usually added for a reason. If it was in response to an incident, that
> changes our first job entirely — we would check for leftover back doors before touching anything else.
> If it was routine housekeeping, that is a fine answer too. This directly informs B3.6.*

**C9 — `blog.kohlex.com` is recorded in the site's public technology history, but does not resolve
today. What happened to it — is the content archived, and were redirects put in place?**
> *Why: a blog that disappeared without redirects is a common cause of broken inbound links and of
> Google still serving pages that no longer exist. If there is archived content, it may also be worth
> restoring rather than rewriting.*

**C10 — Who receives `dmarc@kohlex.com` and `report@kohlex.com`? Please send us the last 30 days of
DMARC aggregate reports from those mailboxes.**
> *Why: **this may be the single most valuable thing anyone can send us.** Those reports are an
> automatic daily log, generated by Google and Microsoft, of every message that failed authentication
> while claiming to come from kohlex.com. If contact form mail has been rejected, it is recorded there,
> with the sending server's address. It would confirm or demolish our theory in A3.3 in about ten
> minutes.*

**C11 — Is the 403 response to non-browser traffic (A2.2) a deliberate firewall policy, and can it be
adjusted?**
> *Why: the same rule that blocks bad bots can block Google's crawler, uptime monitoring and
> link-checking tools. Since finding and fixing broken links is our first job, we need to know whether
> we can whitelist our tooling — and whether Google has been able to crawl the site at all.*

**C12 — Have you ever received a report that website enquiries were not arriving, and was anything done
about it?**
> *Why: asked plainly and without blame. If this has been raised before and investigated, whatever was
> found saves us repeating the work. If it has never been raised, that is equally useful to know.*

---

# SECTION D — Two dates that need an answer this week

Everything else in this document can move at your pace. These two cannot.

| Date | What happens | What we need |
|---|---|---|
| **7 October 2026** | **kohlex.com domain registration expires.** If it is not renewed, the website and every kohlex.com email address stop working that day. | Written confirmation that it is renewed or auto-renewing, on a valid card, with a receipt or screenshot. *(C1, B1.2)* |
| **20 October 2026** | **The GoDaddy SSL certificate expires.** It is a purchased certificate, not a free auto-renewing one, so it will not renew itself if nobody pays. Every visitor would then see a red "not secure" warning. | Confirmation of who buys it and whether renewal is automatic. *(B2.6, A2.5)* |

*Both dates were taken from public records on 14 August 2026 and can be verified independently by
anyone in about two minutes. We would rather raise them early and be told they are already handled.*

---

# The short version — what unblocks us

If nothing else comes back, these are the items that stop us working entirely. Six of the original
twelve have now been answered by our own research and no longer need to be asked.

**Still needed from you:**

- [ ] **B1.1** — GoDaddy registrar account access (or transfer + EPP code)
- [ ] **B1.2 / C1** — Confirmation the domain renewal on 7 October 2026 is covered
- [ ] **B2.1** — The real hosting provider behind Sucuri, with control panel login
- [ ] **C6** — Sucuri account access and the origin server address
- [ ] **B2.3** — SFTP/SSH access and database credentials
- [ ] **B3.1** — A WordPress administrator account for us, plus the list of existing admins
- [ ] **B4.2** — Whether an SMTP relay exists inside WordPress *(the highest-value single answer)*
- [ ] **B4.3** — Where the contact form was meant to deliver
- [ ] **C10** — The last 30 days of DMARC reports from `dmarc@kohlex.com`
- [ ] **B2.5** — Confirmation of a working, restorable backup
- [ ] **B7.1 / B7.3** — Written confirmation that Kohlex is the registrant and owns the code, design and content
- [ ] **B1.4** — 2FA and recovery details sorted on every account before handover

**Already answered by our research — confirmation only:**

- ✅ Registrar identified — GoDaddy *(A1.1)*
- ✅ Domain expiry date — 7 October 2026 *(A1.2)*
- ✅ DNS location — GoDaddy nameservers *(A1.3)*
- ✅ Email platform — Google Workspace *(A3.1)*
- ✅ SPF, DKIM and DMARC values — all three published and captured in full *(A3.2)*
- ✅ SSL certificate issuer and expiry — GoDaddy, 20 October 2026 *(A2.5)*
- ✅ A security service sits in front of the site — Sucuri *(A2.1)*
- ✅ Platform confirmed as WordPress, contact form is Contact Form 7 *(A2.3, A4.1)*

---

# Appendix — how we established all of this

Every finding in Section A came from one of the following. All are public, all were read-only, and
all can be reproduced independently by anyone.

| # | Source | Date | What it gave us |
|---|---|---|---|
| 1 | Public WHOIS record for kohlex.com, via GoDaddy's public WHOIS service | 14 Aug 2026 | Registrar, registration and expiry dates, registrar lock status, nameservers, privacy-proxy registrant, DNSSEC status |
| 2 | Public hosting lookup (WhoIsHostingThis) | 14 Aug 2026 | Serving IP address 192.124.249.159, autonomous system AS30148 (Sucuri), server location |
| 3 | Public technology profile of kohlex.com (BuiltWith detailed report) | data current to Jul 2026 | Platform, plugins, tracking tools, chat widget, historical install and removal dates, hosting-signature changes, estimated technology spend |
| 4 | Live public DNS lookups — A, NS, MX, TXT, DKIM, DMARC, plus a 19-name subdomain sweep | 14 Aug 2026 | Serving address, nameservers, Google Workspace mail, exact SPF/DKIM/DMARC values, Google verification token, unidentified TXT record, absence of common subdomains |
| 5 | Live TLS certificate inspection of https://kohlex.com | 14 Aug 2026 | Certificate subject, issuer, validity window, covered hostnames |
| 6 | Live HTTP request to https://kohlex.com | 14 Aug 2026 | The 403 response to non-browser traffic, indicating an active filtering layer |

**What we did not do.** We did not attempt to log into anything, did not probe for vulnerabilities,
did not scan ports, did not attempt to bypass the firewall, and did not submit anything to the contact
form. Every item above is information the site publishes to the world.

**What public research cannot tell anyone.** Credentials. Billing. Licence validity. Account
ownership. Server-side configuration, including the mail settings that would settle A3.3. Custom code.
Backups. Contracts and intellectual property. History and intent. That is precisely the boundary
between Section A and Section B — and it is why we still need your help.

---

*Note: kohlex.ai is a separate property and is not covered by this document. It will be picked up as a
separate conversation once kohlex.com is stable.*

*This document does not replace `Kohlex-Handover-Essentials.md`, which remains on file unchanged as
the original statement of what we need.*
