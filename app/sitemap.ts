import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/projects', '/tech-stack', '/contact', '/lets-talk'].map(path => ({ url: `${SITE_URL}${path}` }));
}
