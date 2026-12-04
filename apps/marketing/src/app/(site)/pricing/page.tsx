import type { Metadata } from 'next';
import { PricingCard } from '@/components/pricing-card';
import { pageMeta } from '@/lib/site';

export const metadata: Metadata = pageMeta(
  'Price',
  '₹29,999 once, then ₹3,999 a month. Add HRMS for ₹1,499 a month. HRMS is only sold with Field force.',
  '/pricing',
);

export default function PricingPage() {
  return (
    <main className="price-page" data-tone="light">
      <PricingCard />
    </main>
  );
}
