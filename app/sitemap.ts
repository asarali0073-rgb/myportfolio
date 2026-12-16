import type { MetadataRoute } from 'next';
import { posts } from '@/lib/blog';
import { SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/projects', '/tech-stack', '/blog', ...posts.map(p => `/blog/${p.slug}`), '/contact', '/lets-talk'].map(path => ({ url: `${SITE_URL}${path}` }));
}
