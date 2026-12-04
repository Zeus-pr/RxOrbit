import type { Metadata } from 'next';
import { AuthScene, Wordmark } from '@/components/auth/auth-scene';
import { SignUpForm } from '@/components/auth/sign-up-form';

export const metadata: Metadata = { title: 'Request an account' };

export default function SignUpPage() {
  return (
    <AuthScene>
      <Wordmark />
      <h1>Request an account</h1>
      <p className="lede">An admin or your manager approves it before you can sign in.</p>
      <SignUpForm />
    </AuthScene>
  );
}
