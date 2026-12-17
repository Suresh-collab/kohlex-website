// People shown on /leadership/, in page order. Placeholder entries (sample: true) show only on the
// local dev server (npm run dev), never in a build. With no real people yet, the links to the page
// are hidden and /leadership/ sends visitors to About.
import { getCollection } from 'astro:content';

export const getLeaders = async () =>
  (await getCollection('leaders', (l) => import.meta.env.DEV || !l.data.sample))
    .sort((a, b) => a.data.order - b.data.order || a.data.name.localeCompare(b.data.name));
