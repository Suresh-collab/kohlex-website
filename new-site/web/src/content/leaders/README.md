# Leadership team page: one file per person

Each `.md` file here is one person on `/leadership/`. Clicking a person's card opens their bio on
the same page. The file name is the link to that bio: `jane-doe.md` gives `/leadership/#jane-doe`.

To add someone, copy an existing file, rename it, and fill it in:

```
---
name: "Jane Doe"
title: "Head of Engineering"
group: executive          # executive = photo card and bio; board = name and one line only
board: true               # optional: an executive who also sits on the board (listed in both)
order: 40                 # lower numbers come first
photo: ../../assets/leaders/jane-doe.jpg   # optional; a silhouette shows until there is one
location: "Hyderabad, India"               # optional, shown on the card
email: "jane.doe@kohlex.com"               # optional, shown in the bio
mobile: "+91.000.000.0000"                 # optional
office: "+1.800.656.1952"                  # optional
address:                                   # optional, one line each
  - "65 Enterprise"
  - "Aliso Viejo, CA 92656 USA"
linkedin: "https://www.linkedin.com/in/..."  # optional
---
Two or three short paragraphs of bio.
```

- **Gaps**: write `[[Job title]]` in the front matter, or `<mark>...</mark>` in the bio, for anything
  not known yet. Both show highlighted, and the page shows a "Draft" note until none are left.
- `sample: true` hides a file from the deployed site (it shows on `npm run dev` only).
- **Photos** go in `src/assets/leaders/`: portrait, at least 560 x 700 px, head near the top.
- Get each person's OK before putting their name, photo, phone number or bio on the site.

Company history is separate: edit `MILESTONES` in `src/config.ts`.
