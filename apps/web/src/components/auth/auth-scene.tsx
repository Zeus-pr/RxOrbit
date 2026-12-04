'use client';

import { VantaTrunk } from './vanta-trunk';
import './gate.css';

export function Wordmark() {
  return (
    <p className="rx-wordmark">
      <span aria-hidden>Rx</span>
      <img src="/brand/mark-on-dark.svg" alt="" width={28} height={28} />
      <span aria-hidden>rbit</span>
      <span className="sr-only">RxOrbit</span>
    </p>
  );
}

export function AuthScene({ children }: { children: React.ReactNode }) {
  return (
    <main className="gate">
      <VantaTrunk />
      <div className="gate-panel">{children}</div>
    </main>
  );
}
