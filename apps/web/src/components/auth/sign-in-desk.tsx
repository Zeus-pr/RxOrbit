'use client';

import { useState, type HTMLAttributes } from 'react';
import { Wordmark } from '@/components/auth/auth-scene';
import { SignInForm } from '@/components/auth/sign-in-form';

type Desk = 'field' | 'hr';

/** Fieldforce and HR share the company sign-in and land in different places. */
export function SignInDesk() {
  const [desk, setDesk] = useState<Desk>('field');
  const hr = desk === 'hr';

  return (
    <div>
      <Wordmark />
      <h1>{hr ? 'Sign in to HR' : 'Sign in'}</h1>
      <p className="lede">
        {hr ? 'People, joining and the reporting line' : 'Work email and password.'}
      </p>
      <div
        {...({ focusgroup: 'tablist' } as HTMLAttributes<HTMLDivElement>)}
        aria-label="Sign-in desk"
        className="mb-3 grid grid-cols-2 gap-1 rounded-md border p-1"
      >
        <button
          type="button"
          aria-selected={!hr}
          onClick={() => setDesk('field')}
          className="h-9 rounded-sm text-sm text-muted-foreground"
        >
          Fieldforce
        </button>
        <button
          type="button"
          aria-selected={hr}
          onClick={() => setDesk('hr')}
          className="h-9 rounded-sm text-sm text-muted-foreground"
        >
          HRMS
        </button>
      </div>
      <SignInForm desk={desk} />
    </div>
  );
}
