# Job openings

Each file here is one opening on the Careers page (`/careers/`). Its file name becomes the
web address: `product-engineering-leader.md` shows at `/careers/product-engineering-leader/`.

- **Post a job:** copy an existing file, rename it, change the details, push to git.
  The live site rebuilds in about a minute.
- **Close a job:** set `open: false` and push. It disappears from the list. Delete the file
  only if you also want its page gone.
- **Order:** newest `posted` date first.
- Files starting with `_` are ignored (use that for drafts), and so is this README.

The part between the `---` lines is the summary shown in the list. Everything below it is the
full description on the job's own page, in plain Markdown (`##` headings, `-` bullets).

```
---
title: Mechanical Design Engineer (SolidWorks)
location: Hyderabad, India (on site)
type: Full time
experience: 3 to 6 years
discipline: Mechanical engineering
summary: One or two sentences on the role.
posted: 2026-12-09
open: true
---
```

Applications arrive by email at ku3@kohlex.com for the demo, with the CV attached (PDF or
Word, up to 4 MB). They go through the Vercel function api/apply.js and Resend; see that file
for the RESEND_API_KEY / APPLY_TO / APPLY_FROM settings.
