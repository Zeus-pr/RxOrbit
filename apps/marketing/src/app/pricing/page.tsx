import type { Metadata } from 'next';
import { PricingChoice } from '@/components/pricing-choice';
import { pageMeta } from '@/lib/site';

export const metadata: Metadata = pageMeta(
  'Price',
  '₹29,999 once, then ₹3,999 a month. Add HRMS for ₹1,499 a month.',
  '/pricing',
);

export default function PricingPage() {
  return (
    <main className="page">
      <h1 id="content" tabIndex={-1}>
        Price
      </h1>
      <PricingChoice />
    </main>
  );
}
