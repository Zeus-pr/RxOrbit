'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useRef } from 'react';
import { isCurrent, NAV } from '@/lib/site';

export function SiteHeader() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const menuId = useId();

  useEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    let observer: ResizeObserver | undefined;
    let frame = 0;
    let lastWidth = 0;
    let cancelled = false;

    const measure = () => {
      const wasOpen = menu.matches(':popover-open');
      menu.removeAttribute('popover');
      header.classList.add('is-measuring', 'is-wide');
      const fits = inner.scrollWidth <= inner.clientWidth + 1;
      header.classList.toggle('is-wide', fits);
      if (!fits) {
        menu.setAttribute('popover', 'auto');
        if (wasOpen) menu.showPopover();
      }
      requestAnimationFrame(() => header.classList.remove('is-measuring'));
    };

    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const width = header.clientWidth;
        if (!header.classList.contains('is-wide') && width <= lastWidth) return;
        lastWidth = width;
        measure();
      });
    };

    void (async () => {
      if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
        await import('@oddbird/popover-polyfill');
      }
      if (cancelled) return;
      observer = new ResizeObserver(schedule);
      observer.observe(header);
      observer.observe(menu);
      schedule();
    })();

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, []);

  return (
    <header className="site-header" ref={headerRef}>
      <div className="header-inner" ref={innerRef}>
        <Link className="wordmark" href="/">
          Rx<span className="orbit">Orbit</span>
        </Link>
        <nav className="site-nav" aria-label="Primary">
          <button
            className="menu-button"
            type="button"
            popoverTarget={menuId}
            popoverTargetAction="toggle"
            aria-controls={menuId}
          >
            Menu
          </button>
          <ul id={menuId} className="site-menu" popover="auto" ref={menuRef}>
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
