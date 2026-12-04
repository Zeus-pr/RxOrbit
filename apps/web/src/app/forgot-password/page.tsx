import type { Metadata } from 'next';
import { Suspense } from 'react';
import { AuthScene, Wordmark } from '@/components/auth/auth-scene';
import { ForgotPasswordForm } from '@/components/auth/forgot-password-form';

export const metadata: Metadata = { title: 'Reset your password', referrer: 'no-referrer' };

export default function ForgotPasswordPage() {
  return (
    <AuthScene>
      <Wordmark />
      <h1>Reset your password</h1>
      <p className="lede">We email a 6-digit code to your work address.</p>
      <Suspense fallback={<div className="h-64" aria-busy="true" />}>
        <ForgotPasswordForm />
      </Suspense>
    </AuthScene>
  );
}
