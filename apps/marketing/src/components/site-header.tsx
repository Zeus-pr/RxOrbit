'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { isCurrent, NAV } from '@/lib/site';

export function SiteHeader() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const apply = () => {
      const y = header.offsetHeight + 2;
      const hit = document.elementFromPoint(window.innerWidth / 2, y);
      const tone = hit?.closest('[data-tone]')?.getAttribute('data-tone');
      header.dataset.tone = tone === 'light' ? 'light' : 'dark';
    };

    apply();
    window.addEventListener('scroll', apply, { passive: true });
    window.addEventListener('resize', apply);
    return () => {
      window.removeEventListener('scroll', apply);
      window.removeEventListener('resize', apply);
    };
  }, [pathname]);

  return (
    <header className="site-header" data-tone={pathname === '/' ? 'dark' : 'light'} ref={headerRef}>
      <div className="header-inner">
        <Link className="wordmark" href="/">
          Rx<span className="orbit">Orbit</span>
        </Link>
        <nav aria-label="Primary">
          <ul className="site-nav">
            {NAV.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isCurrent(pathname, link.href) ? 'page' : undefined}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
