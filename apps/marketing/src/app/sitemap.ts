import type { MetadataRoute } from 'next';
import { CANONICAL_HOST } from '@/lib/site';

export const dynamic = 'force-static';

const PATHS = [
  '/',
  '/field-force/',
  '/hrms/',
  '/pricing/',
  '/contact/',
  '/privacy/',
  '/terms/',
  '/security/',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({ url: `${CANONICAL_HOST}${path}` }));
}
