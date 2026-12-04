import type { Metadata } from 'next';
import { pageMeta } from '@/lib/site';

export const metadata: Metadata = pageMeta(
  'Terms',
  'Field force is ₹29,999 once, then ₹3,999 a month. HRMS is ₹1,499 a month, only with Field force.',
  '/terms',
);

export default function TermsPage() {
  return (
    <main className="legal-main" data-tone="light">
      <h1 id="content" tabIndex={-1}>
        Terms
      </h1>
      <div className="prose">
        <p>RxOrbit is field force software for pharmaceutical companies.</p>
        <p>
          Field force is ₹29,999 once, then ₹3,999 a month. HRMS is ₹1,499 a month and only comes
          with Field force. With HRMS, the monthly price is ₹5,498.
        </p>
        <p>
          A company is added after you write to RxOrbit. The note on this site is not open yet, so a
          note here does not add a company.
        </p>
        <p>There is no checkout on rxorbit.services.</p>
      </div>
    </main>
  );
}
