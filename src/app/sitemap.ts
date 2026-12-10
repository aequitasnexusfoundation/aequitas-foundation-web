import type { MetadataRoute } from 'next';
import { reader } from '@/lib/reader';

const BASE_URL = 'https://aequitasnexus.foundation';

const STATIC_ROUTES = [
  '/',
  '/protocol',
  '/communities',
  '/governance',
  '/platforms',
  '/legal',
  '/about',
  '/verifier',
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pageSlugs = await reader.collections.pages.list();
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === '/' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1.0 : 0.8,
  }));

  const dynamicEntries: MetadataRoute.Sitemap = pageSlugs.map((slug) => ({
    url: `${BASE_URL}/${slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticEntries, ...dynamicEntries];
}
