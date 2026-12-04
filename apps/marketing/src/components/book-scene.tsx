'use client';

import { Children, useLayoutEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function BookScene({ children }: { children: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const items = Children.toArray(children);
  const steps = Math.max(items.length - 1, 1);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (items.length < 2) return;

    const row = track.querySelector<HTMLElement>('[data-row]');
    const cover = track.querySelector<HTMLElement>('[data-cover]');
    if (!row || !cover) return;

    track.classList.add('is-scroll');
    const ctx = gsap.context(() => {
      gsap.to(row, {
        x: () => -(cover.offsetWidth * steps),
        ease: 'none',
        scrollTrigger: {
          trigger: track,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.5,
          snap: 1 / steps,
          invalidateOnRefresh: true,
        },
      });
    }, track);

    return () => {
      ctx.revert();
      track.classList.remove('is-scroll');
    };
  }, [items.length, steps]);

  return (
    <div
      className="book-track"
      data-tone="dark"
      ref={trackRef}
      style={{ '--steps': steps } as CSSProperties}
    >
      <div className="book-stage">
        <h2 className="book-label">The books</h2>
        <div className="book-row" data-row>
          {items.map((child, index) => (
            <div className="book-cover" data-cover key={index}>
              {child}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
