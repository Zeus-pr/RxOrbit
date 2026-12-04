'use client';

import Aurora from './Aurora';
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
      <Aurora
        className="gate-bg"
        colorStops={['#9A4332', '#5c2a22', '#f4f1ea']}
        amplitude={0.8}
        blend={0.55}
        speed={0.6}
      />
      <div className="gate-panel">{children}</div>
    </main>
  );
}
