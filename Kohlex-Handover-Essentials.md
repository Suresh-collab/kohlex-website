# kohlex.com — Handover Essentials

**What this is:** the short list of things we need from you so that we can take over day-to-day
maintenance of kohlex.com and start fixing it.

**What we are *not* doing:** we are not rebuilding the site, not changing the technology, and not
redesigning it. The site stays exactly as it is built today (WordPress). We simply need to get
inside it so we can repair the broken links, refresh the out-of-date content, and keep it running.

**Why we are asking:** every item below is something we physically cannot do the work without.
Under each question there is a short line in *italics* explaining why we need it. Nothing here is
"nice to have" — if an answer is missing, a specific repair job is blocked.

**How to reply:** answer inline in this document, or send the credentials separately through a
password manager / secure link and just mark the item as "sent". Please tell us if something does
not exist — "there is none" is a perfectly good answer and is much more useful to us than silence.

---

## 1. The domain name — kohlex.com

**1.1** Which company holds the domain registration for kohlex.com (GoDaddy, Namecheap,
Network Solutions, other)? Please give us the login for that account, or transfer the domain into
an account we control.
> *Why: this is the master key to the address "kohlex.com" itself. Without it we cannot point the
> website anywhere, fix the security certificate, or stop the domain lapsing.*

**1.2** When does the domain expire, and is auto-renew switched on? Whose card is it billed to?
> *Why: if a domain quietly expires, the whole website and all company email go dark the same day.
> We need to know the date and make sure someone is paying it.*

**1.3** Where are the DNS records managed — at the registrar, or somewhere else such as Cloudflare?
Please provide access, plus an export of the current records if you can.
> *Why: DNS is the address book that connects kohlex.com to the server and to email. Almost every
> "the site is down" or "email isn't arriving" problem is fixed here.*

**1.4** For every account you hand over (registrar, DNS, hosting, WordPress, email, Google): is
two-factor authentication switched on, whose phone or authenticator app receives the codes, and what
email address and phone number are set as the account's recovery contacts? Where 2FA is tied to a
personal device, please move it to a Kohlex-controlled address or app before handover, and send us
any backup/recovery codes.
> *Why: this is the single most common way a handover fails. A password on its own is not access —
> if the login prompts for a code that goes to a phone we do not have, or the "forgot password" link
> sends mail to someone who has left, we are locked out of the account even though we hold the
> password. Please check this one item for every account before you send anything.*

**1.5** Are there any other addresses under this domain — for example staging.kohlex.com,
old.kohlex.com, an intranet, or an FTP area?
> *Why: forgotten sub-sites are the most common source of security breaches and of Google showing
> old, wrong pages. We need the full list so nothing is left unattended.*

---

## 2. Where the website lives — hosting

**2.1** Who is the hosting provider, what plan is it on, and what is the control panel address?
Please give us the login (cPanel / Plesk / provider dashboard).
> *Why: this is where the website's files and database actually sit. No hosting access means no
> repairs of any kind.*

**2.2** Is the hosting paid by Kohlex directly, or bought through you and resold? If resold, can it
be moved to a Kohlex account, and what notice is needed?
> *Why: if the account is in your name we can be locked out at any time. We need it in Kohlex's own
> name so the site is genuinely ours to maintain.*

**2.3** Please provide SFTP or SSH access, and the database details (host, database name, username,
password).
> *Why: some fixes — broken theme code, stuck plugins, a corrupted page — can only be done at file
> and database level, not from inside WordPress.*

**2.4** What versions are currently running: PHP, MySQL, and WordPress?
> *Why: old versions are the number-one cause of both hacks and "the site broke when we updated
> something". We need to know what we are starting from before we touch anything.*

**2.5** Are backups being taken? How often, how long are they kept, where are they stored, and has
a restore ever actually been tested?
> *Why: before we change anything on a live site we must be able to put it back. An untested backup
> is not a backup.*

**2.6** Who manages the SSL certificate (the padlock), is it free/auto-renewing or purchased, and
when does it expire?
> *Why: when this lapses, every visitor sees a red "not secure" warning and most simply leave.*

**2.7** Is there anything sitting in front of the site — Cloudflare, a firewall, a security service?
If so, please provide access.
> *Why: these can silently block our changes or cache old content, making a fixed page still look
> broken. We need to be able to clear and configure them.*

---

## 3. Getting inside the website — WordPress

**3.1** Please create an **Administrator** account for us, and send the full list of existing admin
users.
> *Why: this is how we edit pages, fix links, and update content. The existing list matters because
> accounts belonging to people who have left are a live security risk and we will want to close them.*

**3.2** Confirm the theme in use (we believe it is **Avada**). Is the licence registered to Kohlex,
is it still valid, and which Envato/ThemeForest account holds it?
> *Why: without a valid licence we cannot download theme updates or get support — which means we
> cannot fix theme-level bugs or keep the design working on new browsers.*

**3.3** Please list every plugin in use, marking which are paid, whether the licence is active, who
renews it, and the annual cost.
> *Why: paid plugins stop receiving updates when the licence lapses, and broken plugins are a very
> common cause of broken pages and dead forms. We need to know what we are inheriting and what it
> costs to keep alive.*

**3.4** Has any custom code been written for this site — a child theme, custom plugin, or snippets
pasted into theme files? Where is that code, and does Kohlex own it?
> *Why: custom code is invisible until it breaks. If we do not know it exists, a routine update can
> take a page down and we will not know why. We also need written confirmation Kohlex owns it, so we
> are allowed to change it.*

**3.5** Is the site's code kept in any version control (GitHub, Bitbucket, GitLab)? If so, please
give access.
> *Why: this gives us the history of what changed and when, so we can undo a bad change safely
> instead of guessing.*

**3.6** Has the site ever been hacked, defaced, or cleaned of malware?
> *Why: sites that were compromised once usually still have a back door left behind. If it has
> happened, we will check for leftovers before we do anything else.*

**3.7** Are there any passwords or API keys written directly into wp-config.php or theme files?
> *Why: these need to be changed at handover. Anything hard-coded is still valid for whoever has
> seen the files, even after account passwords are changed.*

---

## 4. Email and the contact form

**4.1** Where does Kohlex email actually run — Google Workspace, Microsoft 365, or the hosting
provider's own mail? Who has admin access?
> *Why: the website sends mail through this. If we cannot see it, we cannot prove a contact form is
> or is not delivering.*

**4.2** Is the website configured to send mail through a relay (SendGrid, Postmark, Amazon SES,
Workspace SMTP)? If yes, please provide the account. If none has ever existed, please say so
explicitly.
> *Why: WordPress on its own is very unreliable at sending email — messages usually land in spam or
> vanish silently. This is the single most likely reason enquiries have not been arriving.*

**4.3** Which mailbox was the website's contact form supposed to deliver to, and has anybody been
checking it?
> *Why: we need one confirmed destination address to test against. Until we have it, we cannot tell
> a fixed form from a broken one.*

**4.4** Are SPF, DKIM and DMARC records set up for kohlex.com? Please share the current values.
> *Why: these are the records that tell Gmail and Outlook that mail from Kohlex is genuine. Without
> them, even a perfectly working form goes to junk.*

**4.5** Roughly how many enquiries has the website produced in the last 24 months?
> *Why: it tells us whether the form has been broken all along, and gives us a baseline to prove the
> fix worked.*

---

## 5. Things bolted onto the site

**5.1** There is a chat widget on the homepage. Who installed it, is there a contract behind it, and
can it be removed without breaking anything?
> *Why: it currently appears to be a leftover demo. We want to either make it work properly or take
> it off — but not delete something that is under a paid contract.*

**5.2** Is there a Google reCAPTCHA account with keys registered for kohlex.com?
> *Why: if the spam protection keys are wrong or expired, the contact form silently refuses every
> submission. This is a common invisible cause of "nobody ever contacts us".*

**5.3** Any other embedded services — live chat, newsletter signup, booking tool, tracking pixels,
ad tags? Please list them with the accounts they belong to.
> *Why: each of these can break a page or slow it down, and each needs an owner. We cannot maintain
> what we do not know is there.*

**5.4** Are there any yearly subscriptions attached to the website that we would be taking on?
Please list them with renewal dates and amounts.
> *Why: so nothing lapses unnoticed and takes a working feature down with it.*

---

## 6. Tracking and search visibility

**6.1** Please give access to the Google Analytics account. Does a GA4 property exist, or only the
old Universal Analytics one?
> *Why: Universal Analytics stopped collecting data in July 2023. If nothing replaced it, the site
> has been recording nothing for over two years and we cannot measure whether our fixes help.*

**6.2** Is there a Google Search Console property for kohlex.com, and who is the verified owner?
> *Why: this is where Google reports broken pages, indexing problems, and search errors. It is our
> fastest way to find every broken link on the site instead of hunting manually.*

**6.3** Do you hold any exported historical traffic data from before July 2023?
> *Why: it is the only "before" picture we will ever get. Once the old account closes, it is gone.*

**6.4** Is there a Google Business Profile, Google Ads account, or Bing Webmaster account tied to
the site?
> *Why: these show wrong addresses and dead links publicly, and they are fixed in different places
> from the website itself.*

---

## 7. Ownership — are we allowed to change it?

**7.1** Is there a written contract or agreement covering the work done on kohlex.com? Please share
it.
> *Why: it tells us what was agreed, what is still owed, and — most importantly — who owns the
> result.*

**7.2** Does that agreement assign intellectual property in the website's code, design and content
to Kohlex? If not, who owns it today?
> *Why: this is the critical one. If the site's design or custom code is not Kohlex's property, we
> are not legally free to modify it, and we would need written permission before touching it.*

**7.3** Can you confirm in writing that all theme, plugin and stock-image licences on the site are
transferable to Kohlex?
> *Why: some licences are tied to the buyer's account and do not move. If one does not transfer, we
> have to buy it again or replace that component — better to find out now than after it stops
> working.*

**7.4** Was any content, photography, or design on the site created or licensed by you rather than
Kohlex, which would therefore *not* transfer?
> *Why: we need to know which items must be replaced rather than edited, so we do not leave Kohlex
> using something it has no right to.*

**7.5** What notice period applies to ending the current arrangement, and are there any exit fees?
> *Why: so the handover is planned and clean, with no gap where nobody is looking after the site.*

**7.6** Would you be willing to stay reachable for questions for 30 days after handover?
> *Why: there are always a handful of "why was it done this way" questions. Half an hour of your
> time saves us days of guesswork and protects the site from us breaking something we did not
> understand.*

---

## 8. People — who we contact when something needs a decision

**8.1** Who at Kohlex is the single person we go to for day-to-day approvals — content changes,
sign-off on a fix, permission to take something down? Please give a name, email and phone.
> *Why: most maintenance work stalls not on technical problems but on waiting for someone to say
> yes. One named person, reachable, keeps the work moving.*

**8.2** Who else needs to approve, and for what — brand and logo use, legal or policy wording,
anything naming a client publicly? Please name a person per item.
> *Why: so we ask the right person the first time instead of a change sitting in a queue for weeks.*

**8.3** For each supplier account (hosting, domain registrar, email provider, any paid plugin or
service): who is the account holder on record, and is there a named account manager or support
contact we can quote a reference number to?
> *Why: when a server goes down or a licence is disputed, support will only talk to the account
> holder. Without that name we cannot open a ticket at the moment we most need one.*

**8.4** Who at your end is our technical contact during handover, and what is the best way and time
to reach them?
> *Why: so questions during the transition go to a person rather than a shared inbox.*

**8.5** Is there anyone who has been maintaining this site informally — a freelancer, a past
employee, an agency used for one job — who still holds access or knowledge?
> *Why: these people almost always still have logins nobody has revoked, and they are usually the
> only ones who know why something was built the way it was.*

---

## 9. The short version — the twelve items that unblock us

If nothing else comes back, these twelve are the ones that stop us working entirely:

- [ ] Domain registrar access for kohlex.com
- [ ] DNS access (or a full export of the records)
- [ ] Hosting control panel login
- [ ] SFTP/SSH access and database credentials
- [ ] WordPress administrator account for us, plus the list of existing admins
- [ ] Avada theme licence details and confirmation it is valid
- [ ] List of paid plugins and their licence status
- [ ] Where the contact form is meant to deliver, and any SMTP/mail relay account
- [ ] Confirmation of a working, restorable backup
- [ ] Written confirmation that Kohlex owns the site's code, design and content
- [ ] 2FA and recovery details sorted for every account handed over (codes not going to a personal
      phone or a departed employee's email)
- [ ] One named Kohlex contact for day-to-day approvals, with email and phone

---

# What we are going to fix, in plain English

This is the work we intend to start on as soon as the access above is in place. Same site, same
technology — repaired and brought up to date, not replaced.

### Broken links across the site
Many links currently lead to pages that no longer exist, giving visitors an error page. We will run
a full scan of every link on the site, list every broken one, and either point it at the correct
page or remove it. Where a page is genuinely gone, we set up a redirect so old links from Google
and from other websites still land somewhere sensible instead of an error.

### The contact form
Right now there is good reason to believe messages sent through the site are not reaching anybody.
We will confirm where they are supposed to go, set up a proper mail-sending service so messages
cannot silently vanish, fix the spam protection, and then test it end to end — we send a message,
and we confirm it arrives in the inbox. We will also add a confirmation message on screen so the
visitor knows it worked.

### The navigation menu
The menu is the map of the site. We will make sure every item in it leads somewhere real, remove
entries pointing at pages that no longer exist, and reorder it so the things Kohlex actually sells
come first. Same for the footer, which usually collects the oldest and most neglected links.

### Out-of-date content
Pages describing services, people, or capabilities that have moved on. We will go through the site
page by page with Kohlex and mark each one as: keep as is, needs a text refresh, or remove. Then we
update the text and images accordingly. No page gets left in an "obviously old" state.

### The gallery and images
Images that fail to load, load extremely slowly, or appear stretched. We will replace the missing
ones, compress the oversized ones so pages load quickly, and add proper descriptions to each image
so the site works for screen readers and shows up in image search.

### Software updates and security
WordPress, the theme, and the plugins are all likely behind. We take a full backup first, then
update everything in a safe order, checking the site after each step. Anything no longer used gets
removed. Old administrator accounts get closed and passwords get changed.

### Speed and mobile
We will check how the site behaves on a phone, since that is how most visitors arrive, and fix the
layout where it breaks. Then we deal with the things making pages slow — large images, unnecessary
scripts, missing caching.

### Search visibility
We will connect Google Search Console so we can see exactly which pages Google thinks are broken,
set up current analytics so there is real data again, and make sure each page has a proper title
and description rather than a default one.

### The safety net
Before any of the above, we put in place a proper backup schedule and — where possible — a copy of
the site we can test changes on first. That way nothing we do risks the live site, and if anything
does go wrong we can restore it within minutes rather than hours.

---

*Note: kohlex.ai is a separate property and is not covered by this document. We will pick that up as
a separate conversation once kohlex.com is stable.*
