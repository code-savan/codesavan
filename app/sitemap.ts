import type { MetadataRoute } from 'next';
import { site } from '@/components/site/data';

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url, lastModified: '2026-12-02', changeFrequency: 'monthly', priority: 1 }];
}
