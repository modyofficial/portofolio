import type { MetadataRoute } from 'next';
import { siteUrl, basePath } from '@/lib/utils';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  return siteUrl ? [{ url: `${siteUrl}${basePath}/`, changeFrequency: 'monthly', priority: 1 }] : [];
}
