'use client';

import { useLayoutEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RING_D, RING_END } from '@/lib/ring';
import { RingMorph } from './ring-morph';

gsap.registerPlugin(ScrollTrigger);

export function OpeningScene({ children }: { children: ReactNode }) {
  const trackRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const stroke = track.querySelector<SVGPathElement>('[data-ring]');
    const bead = track.querySelector<SVGCircleElement>('[data-bead]');
    const mark = track.querySelector<HTMLElement>('[data-mark]');
    if (!stroke || !bead || !mark) return;

    const length = stroke.getTotalLength();
    const start = stroke.getPointAtLength(0);
    stroke.style.strokeDasharray = `${length}`;
    stroke.style.strokeDashoffset = `${length}`;
    bead.setAttribute('cx', String(start.x));
    bead.setAttribute('cy', String(start.y));
    const proxy = { p: 0 };
    track.classList.add('is-scroll');

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: track,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.5,
          onUpdate: (self) => {
            const morph = track.querySelector<HTMLElement>('[data-morph]');
            if (morph) morph.hidden = self.progress > 0.004;
          },
        },
      });
      tl.to(
        proxy,
        {
          p: 1,
          duration: 0.64,
          ease: 'none',
          onUpdate: () => {
            const point = stroke.getPointAtLength(proxy.p * length);
            bead.setAttribute('cx', String(point.x));
            bead.setAttribute('cy', String(point.y));
            stroke.style.strokeDasharray = `${length}`;
            stroke.style.strokeDashoffset = String(length * (1 - proxy.p));
          },
        },
        0,
      );
      tl.to(mark, { scale: 0.42, duration: 0.36, ease: 'none', transformOrigin: '50% 45%' }, 0.64);
    }, track);

    return () => {
      ctx.revert();
      track.classList.remove('is-scroll');
    };
  }, []);

  return (
    <section className="opening-track" data-tone="dark" ref={trackRef}>
      <div className="opening-stage">
        <div className="mark-slot" data-mark>
          <div className="ring-live">
            <svg className="ring-svg" viewBox="0 0 200 200" role="img" aria-label="RxOrbit">
              <path data-ring d={RING_D} fill="none" stroke="#FFFFFF" strokeWidth="28" />
              <circle data-bead cx={RING_END.x} cy={RING_END.y} r="16" fill="#9A4332" />
            </svg>
            <RingMorph />
          </div>
          <img className="ring-still" src="/ring.png" alt="RxOrbit" width={1920} height={1080} />
        </div>
        <div className="hero-copy">{children}</div>
      </div>
    </section>
  );
}
