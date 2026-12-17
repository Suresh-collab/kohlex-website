# Leadership page: one file per person

Each `.md` file here is one person on `/leadership/`. The file name becomes the web address:
`jane-doe.md` gives `/leadership/jane-doe/`.

To add someone, copy a placeholder file, rename it, and fill it in:

```
---
name: "Jane Doe"
title: "Head of Engineering"
group: executive          # executive = photo card and bio page; board = name and one line only
order: 30                 # lower numbers come first
photo: ../../assets/leaders/jane-doe.jpg   # optional; a silhouette shows until there is one
location: "Hyderabad, India"               # optional
linkedin: "https://www.linkedin.com/in/..."  # optional
---
Two or three short paragraphs of bio.
```

- **Delete the `sample: true` line** once the details are real. Files that still have it show
  only on your own machine (`npm run dev`), never on the deployed site.
- **Delete** the placeholder files you don't need. With no board files, the board section disappears.
- **Photos** go in `src/assets/leaders/`: portrait, at least 560 x 700 px, head near the top.
- Get each person's OK before putting their name, photo or bio on the site.

Company history is separate: edit `MILESTONES` in `src/config.ts`.
