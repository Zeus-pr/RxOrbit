import type { Metadata } from 'next';
import { Suspense } from 'react';
import { AuthScene } from '@/components/auth/auth-scene';
import { SignInDesk } from '@/components/auth/sign-in-desk';

export const metadata: Metadata = { title: 'Sign in' };

export default function SignInPage() {
  return (
    <AuthScene>
      <Suspense fallback={<div className="min-h-64" aria-busy="true" />}>
        <SignInDesk />
      </Suspense>
    </AuthScene>
  );
}
