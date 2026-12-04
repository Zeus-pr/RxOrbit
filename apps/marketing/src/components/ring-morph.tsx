'use client';

import { useEffect, useRef } from 'react';

const WHITE = 1400;
const CORAL = 70;
const DURATION_MS = 1800;
const INNER = 60 / 94;
const BEAD_Y = 77 / 94;
const BEAD_R = 16 / 94;
const GAP_START = (72 * Math.PI) / 180;
const GAP_END = (108 * Math.PI) / 180;
const ARC = Math.PI * 2 - (GAP_END - GAP_START);

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function ringPoint(rand: () => number) {
  const radius = Math.sqrt(rand() * (1 - INNER * INNER) + INNER * INNER);
  const theta = GAP_END + rand() * ARC;
  return [Math.cos(theta) * radius, Math.sin(theta) * radius] as const;
}

function beadPoint(rand: () => number) {
  const theta = rand() * Math.PI * 2;
  const radius = Math.sqrt(rand()) * BEAD_R;
  return [Math.cos(theta) * radius, BEAD_Y + Math.sin(theta) * radius] as const;
}

function cloudPoint(rand: () => number) {
  const theta = rand() * Math.PI * 2;
  const radius = Math.sqrt(rand()) * 0.45;
  return [Math.cos(theta) * radius, Math.sin(theta) * radius] as const;
}

function ease(t: number) {
  return t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
}

export function RingMorph() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let cleanup = () => {};
    let cancelled = false;

    void (async () => {
      try {
        const THREE = await import('three');
        if (cancelled) return;
        cleanup = mount(THREE, host);
      } catch {
        host.hidden = true;
      }
    })();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return <div className="ring-canvas" ref={hostRef} data-morph aria-hidden="true" />;
}

function mount(THREE: typeof import('three'), host: HTMLDivElement) {
  const rand = mulberry32(0x9a4332);
  const count = WHITE + CORAL;
  const starts = new Float32Array(count * 3);
  const targets = new Float32Array(count * 3);
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count; i += 1) {
    const start = cloudPoint(rand);
    const target = i < WHITE ? ringPoint(rand) : beadPoint(rand);
    starts[i * 3] = start[0];
    starts[i * 3 + 1] = start[1];
    targets[i * 3] = target[0];
    targets[i * 3 + 1] = target[1];
    positions[i * 3] = start[0];
    positions[i * 3 + 1] = start[1];
  }

  const dot = document.createElement('canvas');
  dot.width = 32;
  dot.height = 32;
  const ctx = dot.getContext('2d');
  if (!ctx) return () => {};
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(16, 16, 15, 0, Math.PI * 2);
  ctx.fill();

  const texture = new THREE.CanvasTexture(dot);
  const whiteGeometry = new THREE.BufferGeometry();
  whiteGeometry.setAttribute(
    'position',
    new THREE.BufferAttribute(positions.subarray(0, WHITE * 3), 3),
  );
  const coralGeometry = new THREE.BufferGeometry();
  coralGeometry.setAttribute(
    'position',
    new THREE.BufferAttribute(positions.subarray(WHITE * 3), 3),
  );
  const map = {
    map: texture,
    transparent: true,
    alphaTest: 0.5,
    depthWrite: false,
    size: 3.2,
    sizeAttenuation: false,
    toneMapped: false,
  };
  const whiteMaterial = new THREE.PointsMaterial({ ...map, color: 0xffffff });
  const coralMaterial = new THREE.PointsMaterial({ ...map, color: 0x9a4332 });
  const white = new THREE.Points(whiteGeometry, whiteMaterial);
  const coral = new THREE.Points(coralGeometry, coralMaterial);
  const scene = new THREE.Scene();
  scene.add(white, coral);
  const camera = new THREE.OrthographicCamera(-1.35, 1.35, 1.35, -1.35, 0.1, 10);
  camera.position.z = 2;

  let renderer: import('three').WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch {
    dispose();
    return () => {};
  }
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.appendChild(renderer.domElement);

  const resize = () => {
    const width = host.clientWidth;
    const height = host.clientHeight;
    if (width === 0 || height === 0) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
  };
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(host);

  const started = performance.now();
  let frame = 0;
  let stopped = false;

  const tick = (now: number) => {
    const t = Math.min(1, (now - started) / DURATION_MS);
    const e = ease(t);
    for (let i = 0; i < count; i += 1) {
      const sx = starts[i * 3] ?? 0;
      const sy = starts[i * 3 + 1] ?? 0;
      const tx = targets[i * 3] ?? 0;
      const ty = targets[i * 3 + 1] ?? 0;
      positions[i * 3] = sx + (tx - sx) * e;
      positions[i * 3 + 1] = sy + (ty - sy) * e;
    }
    whiteGeometry.attributes.position!.needsUpdate = true;
    coralGeometry.attributes.position!.needsUpdate = true;
    renderer.render(scene, camera);
    if (t < 1) frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);

  function dispose() {
    whiteGeometry.dispose();
    coralGeometry.dispose();
    whiteMaterial.dispose();
    coralMaterial.dispose();
    texture.dispose();
  }

  return () => {
    if (stopped) return;
    stopped = true;
    cancelAnimationFrame(frame);
    observer.disconnect();
    dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}
