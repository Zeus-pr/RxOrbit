'use client';

import { useEffect, useRef } from 'react';

type P5 = new (sketch: (p: P5Instance) => void, node: HTMLElement) => { remove: () => void };

type P5Instance = {
  width: number;
  height: number;
  TWO_PI: number;
  PI: number;
  setup: () => void;
  draw: () => void;
  createCanvas: (w: number, h: number) => { canvas: HTMLCanvasElement };
  windowResized: () => void;
  resizeCanvas: (w: number, h: number) => void;
  strokeWeight: (n: number) => void;
  stroke: (c: string) => void;
  noStroke: () => void;
  noFill: () => void;
  fill: (c: string) => void;
  smooth: () => void;
  clear: () => void;
  translate: (x: number, y: number) => void;
  beginShape: () => void;
  endShape: (mode?: string) => void;
  CLOSE: string;
  vertex: (x: number, y: number) => void;
  circle: (x: number, y: number, d: number) => void;
  radians: (d: number) => number;
  cos: (n: number) => number;
  sin: (n: number) => number;
  noise: (x: number, y: number, z: number) => number;
  random: (n: number) => number;
};

declare global {
  interface Window {
    p5?: P5;
  }
}

function loadScript(src: string) {
  const found = document.querySelector<HTMLScriptElement>(`script[src="${src}"]`);
  if (found?.dataset.loaded === '1') return Promise.resolve();
  return new Promise<void>((resolve, reject) => {
    const script = found ?? document.createElement('script');
    const done = () => {
      script.dataset.loaded = '1';
      resolve();
    };
    script.addEventListener('load', done, { once: true });
    script.addEventListener('error', () => reject(new Error(src)), { once: true });
    if (!found) {
      script.src = src;
      script.async = true;
      document.head.appendChild(script);
    }
  });
}

/**
 * Trunk's own motion (the same noise drift), drawn as the RxOrbit mark:
 * an open ring, with one copper bead in the gap.
 */
export function VantaTrunk() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    let sketch: { remove: () => void } | null = null;
    let cancelled = false;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    void (async () => {
      await loadScript('/vendor/p5.min.js');
      if (cancelled || !ref.current || !window.p5) return;
      const P5 = window.p5;
      sketch = new P5((p) => {
        const rings = window.innerWidth < 700 ? 28 : 42;
        const nSeed = p.random(10000);
        let rOff = p.random(10000);
        let hOff = p.random(10000);
        const top = -Math.PI / 2;
        // The mark opens about 36° at the top.
        const gap = (18 * Math.PI) / 180;

        const sample = (angle: number, ring: number, z: number) => {
          let a = angle % p.TWO_PI;
          if (a < 0) a += p.TWO_PI;
          return p.noise(
            nSeed + p.cos(a) * (0.12 * ring + 0.2),
            rOff + p.sin(a) * (0.12 * ring + 0.2),
            hOff + z,
          );
        };

        const radiusAt = (base: number, angle: number, ring: number) =>
          base + 16 * sample(angle, ring, hOff);

        const open = (angle: number) => {
          let d = angle - top;
          while (d > p.PI) d -= p.TWO_PI;
          while (d < -p.PI) d += p.TWO_PI;
          return Math.abs(d) < gap;
        };

        const drawArc = (base: number, ring: number) => {
          let drawing = false;
          for (let deg = 0; deg <= 360; deg++) {
            const angle = p.radians(deg);
            if (open(angle)) {
              if (drawing) {
                p.endShape();
                drawing = false;
              }
              continue;
            }
            if (!drawing) {
              p.beginShape();
              drawing = true;
            }
            const radius = radiusAt(base, angle, ring);
            p.vertex(radius * p.cos(angle), radius * p.sin(angle));
          }
          if (drawing) p.endShape();
        };

        p.setup = () => {
          const canvas = p.createCanvas(host.clientWidth, host.clientHeight);
          canvas.canvas.style.position = 'absolute';
          canvas.canvas.style.inset = '0';
          p.smooth();
        };

        p.windowResized = () => {
          p.resizeCanvas(host.clientWidth, host.clientHeight);
        };

        p.draw = () => {
          if (!reduced) {
            rOff -= 0.02;
            hOff += 0.00005;
          }
          p.clear();
          p.translate(p.width / 2, p.height / 2);

          const mark = Math.min(p.width, p.height) * 0.16;
          p.noStroke();
          p.fill('#1A1714');
          p.beginShape();
          const start = top + gap;
          const end = top - gap + p.TWO_PI;
          for (let angle = start; angle <= end; angle += 0.03) {
            const radius = radiusAt(mark, angle, 0);
            p.vertex(radius * p.cos(angle), radius * p.sin(angle));
          }
          for (let angle = end; angle >= start; angle -= 0.03) {
            const radius = radiusAt(mark * (60 / 94), angle, 0);
            p.vertex(radius * p.cos(angle), radius * p.sin(angle));
          }
          p.endShape(p.CLOSE);

          const bead = radiusAt(mark * 0.82, top, 0);
          p.fill('#9A4332');
          p.circle(bead * p.cos(top), bead * p.sin(top), mark * 0.34);

          p.noFill();
          p.stroke('#9A4332');
          p.strokeWeight(1.1);
          for (let ring = 1; ring <= rings; ring++) {
            drawArc(mark + 18 + ring * 7, ring);
          }
        };
      }, host);
    })();

    return () => {
      cancelled = true;
      sketch?.remove();
    };
  }, []);

  return <div ref={ref} className="pointer-events-none fixed inset-0 bg-[#f7f6f3]" aria-hidden />;
}
