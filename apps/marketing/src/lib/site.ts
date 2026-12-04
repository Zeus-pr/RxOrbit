import type { Metadata } from 'next';

export const CANONICAL_HOST = 'https://rxorbit.services';

export const NAV = [
  { href: '/field-force', label: 'Field force' },
  { href: '/hrms', label: 'HRMS' },
  { href: '/pricing', label: 'Price' },
  { href: '/contact', label: 'Contact us' },
] as const;

export const LEGAL = [
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
  { href: '/security', label: 'Security' },
] as const;

const OG_IMAGE = { url: '/ring.png', width: 1920, height: 1080, alt: 'RxOrbit' };

export function pageMeta(title: string, description: string, path: string): Metadata {
  const full = path === '/' ? title : `${title} · RxOrbit`;
  return {
    title: path === '/' ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: full,
      description,
      url: path,
      type: 'website',
      siteName: 'RxOrbit',
      images: [OG_IMAGE],
    },
    twitter: { card: 'summary_large_image', title: full, description, images: ['/ring.png'] },
  };
}

export function isCurrent(pathname: string, href: string) {
  const path = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  const target = href.length > 1 && href.endsWith('/') ? href.slice(0, -1) : href;
  return path === target;
}
