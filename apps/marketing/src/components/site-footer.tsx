'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { isCurrent, LEGAL } from '@/lib/site';

export function SiteFooter() {
  const pathname = usePathname();
  return (
    <footer className="site-footer">
      <nav className="footer-inner" aria-label="Legal">
        {LEGAL.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isCurrent(pathname, link.href) ? 'page' : undefined}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </footer>
  );
}
