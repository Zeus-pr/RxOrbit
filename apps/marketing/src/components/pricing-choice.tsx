'use client';

import Link from 'next/link';
import { useState } from 'react';

const WITHOUT = '₹29,999 once then ₹3,999 a month';
const WITH = '₹29,999 once then ₹5,498 a month';

export function PricingChoice() {
  const [hrms, setHrms] = useState(false);
  return (
    <div className="price-column">
      <p className="price-lead">₹29,999 once, then ₹3,999 a month.</p>
      <div className="check">
        <input
          id="add-hrms"
          type="checkbox"
          checked={hrms}
          onChange={(event) => setHrms(event.target.checked)}
        />
        <label htmlFor="add-hrms">Add HRMS ₹1,499 a month</label>
      </div>
      <p className="total" aria-live="polite">
        {hrms ? WITH : WITHOUT}
      </p>
      <Link className="button" href={hrms ? '/contact?hrms=1' : '/contact'}>
        Contact us
      </Link>
    </div>
  );
}
