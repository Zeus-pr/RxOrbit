'use client';

import { Children, useLayoutEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function FrameScene({ id, children }: { id?: string; children: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const items = Children.toArray(children);
  const steps = Math.max(items.length - 1, 1);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (items.length < 2) return;

    const sheets = [...track.querySelectorAll<HTMLElement>('[data-sheet]')];
    track.classList.add('is-scroll');
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: track,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.5,
          snap: 1 / steps,
        },
      });
      sheets.forEach((sheet, index) => {
        if (index === 0) return;
        const covered = sheets[index - 1];
        const fit = covered?.querySelector('[data-cover]');
        const shade = covered?.querySelector('[data-shade]');
        const at = index - 1;
        tl.fromTo(sheet, { yPercent: 101 }, { yPercent: 0, ease: 'none', duration: 1 }, at);
        if (fit) {
          tl.fromTo(
            fit,
            { scale: 1, clipPath: 'inset(0% 0% 0% 0%)' },
            { scale: 0.92, clipPath: 'inset(4% 4% 4% 4%)', ease: 'none', duration: 1 },
            at,
          );
        }
        if (shade) {
          tl.fromTo(shade, { opacity: 0 }, { opacity: 0.45, ease: 'none', duration: 1 }, at);
        }
      });
    }, track);

    return () => {
      ctx.revert();
      track.classList.remove('is-scroll');
    };
  }, [items.length, steps]);

  return (
    <div
      id={id}
      className="frame-track"
      data-tone="light"
      ref={trackRef}
      style={{ '--steps': steps } as CSSProperties}
    >
      <div className="frame-stage">
        {items.map((child, index) => (
          <article className="sheet" data-sheet key={index} style={{ zIndex: index + 1 }}>
            <div className="sheet-fit" data-cover>
              {child}
              <div className="sheet-shade" data-shade />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
