import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const episodes = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/episodes' }),
  schema: ({ image }) =>
    z.object({
      number: z.number().int().positive(),
      title: z.string(),
      date: z.coerce.date(),
      duration: z.string(), // e.g. "58 min"
      summary: z.string(),
      draft: z.boolean().default(false),
      guest: z.object({
        name: z.string(),
        role: z.string(),
        company: z.string(),
        bio: z.string().optional(),
        photo: image().optional(),
        links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
      }),
      // Social share image (Open Graph / X / LinkedIn), from the episode template. Fitted, uncropped, into 1200×630 (see pages/episodes/[slug]/share.jpg.ts).
      shareImage: image().optional(),
      riversideEmbed: z.url().optional(),
      listen: z
        .object({ apple: z.url().optional(), spotify: z.url().optional(), youtube: z.url().optional() })
        .default({}),
      chapters: z.array(z.object({ time: z.string(), title: z.string() })).default([]),
      quote: z.string().optional(),
      mentioned: z.array(z.object({ label: z.string(), url: z.url().optional() })).default([]),
    }),
});

// Co-working directory (/coworking/). One file per space; the body is the "feel" paragraph.
// Photos: src/assets/spaces/<slug>.jpg (credited on the page with photoCredit).
export const OFFERS = {
  'day-pass': 'Day passes',
  'hot-desk': 'Hot desks',
  'dedicated-desk': 'Dedicated desks',
  'private-office': 'Private offices',
  'virtual-address': 'Virtual address',
  membership: 'Membership by application',
  'open-studio': 'Open studio',
} as const;

// Region order on /coworking/, each region's main city (listed first), and the wording its pages use:
// `in` for titles ("Coworking spaces in the Okanagan"), `where` for the display headline.
export const REGIONS: { name: string; main?: string; in: string; where: string }[] = [
  { name: 'Metro Vancouver', main: 'Vancouver', in: 'in Metro Vancouver', where: 'Where Metro Vancouver builds.' },
  { name: 'Greater Victoria', main: 'Victoria', in: 'in Greater Victoria', where: 'Where Victoria builds.' },
  { name: 'Vancouver Island', in: 'on Vancouver Island', where: 'Where the Island builds.' },
  { name: 'Sea to Sky', in: 'in the Sea to Sky', where: 'Where the Sea to Sky builds.' },
  { name: 'Fraser Valley', in: 'in the Fraser Valley', where: 'Where the Valley builds.' },
  { name: 'Okanagan', main: 'Kelowna', in: 'in the Okanagan', where: 'Where the Okanagan builds.' },
  { name: 'Thompson-Shuswap', main: 'Kamloops', in: 'in the Thompson-Shuswap', where: 'Where the Thompson-Shuswap builds.' },
  { name: 'Kootenays and Columbia', main: 'Nelson', in: 'in the Kootenays and Columbia', where: 'Where the Kootenays build.' },
  { name: 'Northern BC', main: 'Prince George', in: 'in Northern BC', where: 'Where the North builds.' },
];

const spaces = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/spaces' }),
  schema: z.object({
    name: z.string(),
    order: z.number().default(100),
    region: z.string(), // e.g. "Greater Victoria"; groups the list and drives the region filter
    city: z.string(), // the area filter within a region
    neighbourhood: z.string(),
    address: z.string().optional(),
    website: z.url(),
    rates: z.url(),
    instagram: z.url().optional(),
    bestFor: z.string(),
    highlights: z.string(),
    offers: z.array(z.enum(Object.keys(OFFERS) as [keyof typeof OFFERS, ...(keyof typeof OFFERS)[]])),
    photoCredit: z.string().optional(),
    episode: z.string().optional(), // slug of a related episode, if a guest runs or works from the space
    lastChecked: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { episodes, spaces };
