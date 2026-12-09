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

export const collections = { jobs };
