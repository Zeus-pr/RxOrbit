import type { Metadata } from 'next';
import { pageMeta } from '@/lib/site';

export const metadata: Metadata = pageMeta(
  'Privacy',
  'Privacy for the public pages at rxorbit.services. The note form does not send.',
  '/privacy',
);

export default function PrivacyPage() {
  return (
    <main className="legal-main" data-tone="light">
      <h1 id="content" tabIndex={-1}>
        Privacy
      </h1>
      <div className="prose">
        <p>These pages are the public site at rxorbit.services.</p>
        <p>
          They do not ask you to sign in. They do not run a shop and they do not take a payment.
        </p>
        <p>
          The note on the Write page is not open. The form does not send, so this site does not
          store a name, a company, an email, or a note from that form.
        </p>
        <p>These pages do not use advertising or analytics cookies.</p>
      </div>
    </main>
  );
}
