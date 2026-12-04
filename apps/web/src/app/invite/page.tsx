import type { Metadata } from 'next';
import { AuthScene, Wordmark } from '@/components/auth/auth-scene';
import { AcceptInviteForm } from '@/components/invites/accept-invite-form';

export const metadata: Metadata = { title: 'Set your password', referrer: 'no-referrer' };

export default function InvitePage() {
  return (
    <AuthScene>
      <Wordmark />
      <h1>Set your password</h1>
      <p className="lede">Your manager invited you to RxOrbit.</p>
      <AcceptInviteForm />
    </AuthScene>
  );
}
