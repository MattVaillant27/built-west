// Shared data helpers for the BC Co-Working directory (/coworking/ and its region and town pages).
import { getCollection, type CollectionEntry } from 'astro:content';
import { REGIONS } from '../content.config';

export type Space = CollectionEntry<'spaces'>;

export const slugify = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const regionInfo = (name: string) =>
  REGIONS.find((r) => r.name === name) ?? { name, main: undefined, in: `in ${name}`, where: `Where ${name} builds.` };

/** "A", "A and B", "A, B and C" */
export const listOf = (items: string[]) =>
  items.length < 2 ? (items[0] ?? '') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;

const rank = (r: string) => { const i = REGIONS.findIndex((x) => x.name === r); return i < 0 ? 99 : i; };

/** Every published space: regions in REGIONS order; within a region the main city first, then towns A to Z, then the data's own order. */
export async function getSpaces(): Promise<Space[]> {
  const all = await getCollection('spaces', (s) => !s.data.draft);
  const isMain = (s: Space) => Number(s.data.city === regionInfo(s.data.region).main);
  return all.sort((a, b) =>
    rank(a.data.region) - rank(b.data.region) || isMain(b) - isMain(a) || a.data.city.localeCompare(b.data.city) || a.data.order - b.data.order);
}

export interface Town { name: string; slug: string; count: number }
export interface Region { name: string; slug: string; count: number; towns: Town[] }

/** Regions and their towns, in page order. A region with one town gets no town pages (its region page covers it). */
export function placesOf(spaces: Space[]): Region[] {
  const regions: Region[] = [];
  for (const s of spaces) {
    let r = regions.find((x) => x.name === s.data.region);
    if (!r) regions.push((r = { name: s.data.region, slug: slugify(s.data.region), count: 0, towns: [] }));
    r.count++;
    let t = r.towns.find((x) => x.name === s.data.city);
    if (!t) r.towns.push((t = { name: s.data.city, slug: slugify(s.data.city), count: 0 }));
    t.count++;
  }
  return regions;
}

export const lastUpdated = (spaces: Space[]) => new Date(Math.max(...spaces.map((s) => +s.data.lastChecked)));
