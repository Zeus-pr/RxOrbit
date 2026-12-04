'use client';

import { useEffect, useRef } from 'react';
import { Mark } from './mark';

const BLACK = 1600;
const CORAL = 80;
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
  const r = Math.sqrt(rand() * (1 - INNER * INNER) + INNER * INNER);
  const theta = GAP_END + rand() * ARC;
  return [Math.cos(theta) * r, Math.sin(theta) * r] as const;
}

function beadPoint(rand: () => number) {
  const theta = rand() * Math.PI * 2;
  const r = Math.sqrt(rand()) * BEAD_R;
  return [Math.cos(theta) * r, BEAD_Y + Math.sin(theta) * r] as const;
}

function cloudPoint(rand: () => number) {
  const theta = rand() * Math.PI * 2;
  const r = Math.sqrt(rand()) * 0.45;
  return [Math.cos(theta) * r, Math.sin(theta) * r] as const;
}

function ease(t: number) {
  return t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
}

export function RingStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const host = hostRef.current;
    if (!stage || !host) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const forced = window.matchMedia('(forced-colors: active)');
    if (motion.matches || forced.matches) return;

    stage.classList.add('is-morphing');
    let cleanup = () => {};
    let cancelled = false;

    const finish = () => {
      stage.classList.remove('is-morphing');
    };

    void (async () => {
      try {
        const THREE = await import('three');
        if (cancelled) return;
        cleanup = mount(THREE, host, finish);
      } catch {
        finish();
      }
    })();

    const stop = () => {
      if (!motion.matches && !forced.matches) return;
      cancelled = true;
      cleanup();
      finish();
    };
    motion.addEventListener('change', stop);
    forced.addEventListener('change', stop);

    return () => {
      cancelled = true;
      cleanup();
      finish();
      motion.removeEventListener('change', stop);
      forced.removeEventListener('change', stop);
    };
  }, []);

  return (
    <div className="mark-stage" ref={stageRef}>
      <Mark className="mark-svg" />
      <div className="ring-host" ref={hostRef} aria-hidden="true" />
    </div>
  );
}

function mount(THREE: typeof import('three'), host: HTMLDivElement, done: () => void): () => void {
  const rand = mulberry32(0x9a4332);
  const count = BLACK + CORAL;
  const starts = new Float32Array(count * 3);
  const targets = new Float32Array(count * 3);
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count; i += 1) {
    const start = cloudPoint(rand);
    const target = i < BLACK ? ringPoint(rand) : beadPoint(rand);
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
  if (!ctx) {
    done();
    return () => {};
  }
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(16, 16, 15, 0, Math.PI * 2);
  ctx.fill();

  const texture = new THREE.CanvasTexture(dot);
  const blackGeometry = new THREE.BufferGeometry();
  blackGeometry.setAttribute(
    'position',
    new THREE.BufferAttribute(positions.subarray(0, BLACK * 3), 3),
  );
  const coralPositions = positions.subarray(BLACK * 3);
  const coralGeometry = new THREE.BufferGeometry();
  coralGeometry.setAttribute('position', new THREE.BufferAttribute(coralPositions, 3));

  const map = {
    map: texture,
    transparent: true,
    alphaTest: 0.5,
    depthWrite: false,
    size: 3.5,
    sizeAttenuation: false,
    toneMapped: false,
  };
  const blackMaterial = new THREE.PointsMaterial({ ...map, color: 0x000000 });
  const coralMaterial = new THREE.PointsMaterial({ ...map, color: 0x9a4332 });
  const black = new THREE.Points(blackGeometry, blackMaterial);
  const coral = new THREE.Points(coralGeometry, coralMaterial);

  const scene = new THREE.Scene();
  scene.add(black, coral);
  const camera = new THREE.OrthographicCamera(-1.35, 1.35, 1.35, -1.35, 0.1, 10);
  camera.position.z = 2;

  let renderer: import('three').WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch {
    dispose();
    done();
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
  let finished = false;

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
    blackGeometry.attributes.position!.needsUpdate = true;
    coralGeometry.attributes.position!.needsUpdate = true;
    renderer.render(scene, camera);
    if (t < 1) frame = requestAnimationFrame(tick);
    else finishOnce();
  };
  frame = requestAnimationFrame(tick);

  function finishOnce() {
    if (finished) return;
    finished = true;
    done();
    teardown();
  }

  function dispose() {
    blackGeometry.dispose();
    coralGeometry.dispose();
    blackMaterial.dispose();
    coralMaterial.dispose();
    texture.dispose();
  }

  function teardown() {
    cancelAnimationFrame(frame);
    observer.disconnect();
    dispose();
    renderer.dispose();
    renderer.domElement.remove();
  }

  return () => {
    if (!finished) teardown();
  };
}
