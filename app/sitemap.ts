import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/create', '/valentines'].map((path) => ({ url: `https://yesmakr.com${path}` }));
}
