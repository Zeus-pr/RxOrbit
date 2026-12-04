import type { Metadata } from 'next';
import Link from 'next/link';
import { RingStage } from '@/components/ring-stage';
import { pageMeta } from '@/lib/site';

export const metadata: Metadata = pageMeta(
  'Field force software for pharmaceutical companies · RxOrbit',
  'Field force software for pharmaceutical companies. ₹29,999 once. Then ₹3,999 a month. A company is added after you write to RxOrbit.',
  '/',
);

export default function HomePage() {
  return (
    <main className="page">
      <div className="hero">
        <RingStage />
        <div>
          <h1 id="content" tabIndex={-1}>
            Field force software for pharmaceutical companies.
          </h1>
          <p className="lede">₹29,999 once. Then ₹3,999 a month.</p>
          <p className="lede">A company is added after you write to us.</p>
          <div className="actions">
            <Link className="button" href="/contact">
              Write to RxOrbit
            </Link>
            <Link href="/pricing">See the price</Link>
          </div>
        </div>
      </div>
      <section className="rows" aria-label="Field force and HRMS">
        <Link href="/field-force">
          <h2>Field force</h2>
          <p>The day, from the tour plan to the approval.</p>
        </Link>
        <Link href="/hrms">
          <h2>HRMS</h2>
          <p>The HR desk for the same company.</p>
        </Link>
      </section>
      <section className="steps-block" aria-label="Steps">
        <ol className="steps">
          <li>Write</li>
          <li>Company</li>
          <li>Field</li>
          <li>HR if you ask</li>
        </ol>
        <p className="close">Write when the company is ready.</p>
      </section>
    </main>
  );
}
