import type { Metadata } from 'next';

export const CANONICAL_HOST = 'https://rxorbit.services';

export const NAV = [
  { href: '/field-force', label: 'Field force' },
  { href: '/hrms', label: 'HRMS' },
  { href: '/pricing', label: 'Price' },
  { href: '/contact', label: 'Write to RxOrbit' },
] as const;

export const LEGAL = [
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
  { href: '/security', label: 'Security' },
] as const;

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
    },
    twitter: { card: 'summary', title: full, description },
  };
}

export function isCurrent(pathname: string, href: string) {
  const path = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  return path === href;
}
