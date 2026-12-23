// Content collections. Jobs: one Markdown file per opening in src/content/jobs/.
// See src/content/jobs/README.md for how to post, edit or close a job.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const jobs = defineCollection({
  loader: glob({ pattern: ['**/*.md', '!**/_*.md', '!README.md'], base: './src/content/jobs' }),
  schema: z.object({
    title: z.string(),
    location: z.string(), // e.g. "Hyderabad, India (on site)"
    type: z.string().default('Full time'),
    experience: z.string(), // e.g. "3 to 6 years"
    discipline: z.string(), // shown as a tag, e.g. "Mechanical engineering"
    summary: z.string(), // one or two sentences for the list
    posted: z.coerce.date(),
    open: z.boolean().default(true), // false = closed: hidden from the list, page kept
    sample: z.boolean().default(false), // true = example posting, labelled on the page
    linkedin: z.string().url().optional(), // the same opening on LinkedIn, linked from the job page
  }),
});

// Leadership page: one Markdown file per person in src/content/leaders/ (see its README).
const leaders = defineCollection({
  loader: glob({ pattern: ['**/*.md', '!README.md'], base: './src/content/leaders' }),
  schema: ({ image }) => z.object({
    name: z.string(),
    title: z.string(), // job title; for the board, one line on who they are
    group: z.enum(['executive', 'board']),
    order: z.number(), // lower first
    photo: image().optional(),
    location: z.string().optional(), // short, shown on the card, e.g. "Aliso Viejo, California"
    email: z.string().email().optional(),
    mobile: z.string().optional(), // as written, e.g. "+1.949.371.3700"
    office: z.string().optional(),
    address: z.array(z.string()).optional(), // office address, one line per entry
    linkedin: z.string().url().optional(),
    board: z.boolean().default(false), // executive who also sits on the Board of Directors
    sample: z.boolean().default(false), // true = placeholder: shows on the local dev server only
  }),
});

export const collections = { jobs, leaders };
