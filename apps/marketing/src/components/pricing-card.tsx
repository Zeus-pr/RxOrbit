'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ClaimFrame } from './screens';

export function PricingCard() {
  const [hrms, setHrms] = useState(false);
  return (
    <div className="price-card">
      <div className="price-copy">
        <h1 id="content" tabIndex={-1}>
          Field force
        </h1>
        <p className="price-once">₹29,999 once.</p>
        <p className="price-month" aria-live="polite">
          {hrms ? '₹5,498 a month.' : '₹3,999 a month.'}
        </p>
        <button
          type="button"
          className="hrms-row"
          aria-pressed={hrms}
          onClick={() => setHrms((on) => !on)}
        >
          Add HRMS ₹1,499 a month
        </button>
        {hrms ? <p className="price-note">HRMS is only sold with Field force.</p> : null}
        <Link className="solid" href={hrms ? '/contact?hrms=1' : '/contact'}>
          Contact us
        </Link>
      </div>
      <div className="price-side">
        <ClaimFrame kicker="" />
      </div>
    </div>
  );
}
