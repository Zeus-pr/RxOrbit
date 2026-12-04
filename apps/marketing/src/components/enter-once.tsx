'use client';

import { useLayoutEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function EnterLine({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const line = ref.current;
    if (!line) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: line,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        },
      );
    }, line);

    return () => ctx.revert();
  }, []);

  return (
    <div className="enter-mask">
      <h2 ref={ref}>{children}</h2>
    </div>
  );
}

export function PhotoEnter({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLImageElement>(null);

  useLayoutEffect(() => {
    const photo = ref.current;
    if (!photo) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        photo,
        { scale: 1.04 },
        {
          scale: 1,
          duration: 1.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: photo,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        },
      );
    }, photo);

    return () => ctx.revert();
  }, []);

  return (
    <div className="photo-frame">
      <img ref={ref} src={src} alt={alt} width={1920} height={1080} />
    </div>
  );
}
