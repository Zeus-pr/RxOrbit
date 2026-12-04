import type { Metadata } from 'next';
import { pageMeta } from '@/lib/site';

export const metadata: Metadata = pageMeta(
  'Security',
  'rxorbit.services serves public pages over HTTPS. There is no password and no payment form on this site.',
  '/security',
);

export default function SecurityPage() {
  return (
    <main className="legal-main" data-tone="light">
      <h1 id="content" tabIndex={-1}>
        Security
      </h1>
      <div className="prose">
        <p>rxorbit.services serves these public pages over HTTPS.</p>
        <p>
          There is no password on this site. There is no payment form. The note form does not send.
        </p>
        <p>The mark animation runs in the browser. It does not upload a picture.</p>
      </div>
    </main>
  );
}
