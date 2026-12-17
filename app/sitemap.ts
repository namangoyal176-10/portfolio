import type { MetadataRoute } from 'next';
import { portfolio } from '@/lib/portfolio';
import { projects } from '@/lib/projects';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/recruiter', '/resume', '/contact', '/github', ...projects.map(p => '/projects/' + p.slug)].map(path => ({ url: portfolio.domain + path }));
}
