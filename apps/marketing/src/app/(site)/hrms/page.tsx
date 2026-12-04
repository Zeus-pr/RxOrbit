import type { Metadata } from 'next';
import { FrameScene } from '@/components/frame-scene';
import { LeaveFrame, LetterFrame, OrgFrame, PeopleFrame, SalaryFrame } from '@/components/screens';
import { pageMeta } from '@/lib/site';

export const metadata: Metadata = pageMeta(
  'HRMS',
  'The HR desk for the same company. ₹1,499 a month. Only with Field force.',
  '/hrms',
);

export default function HrmsPage() {
  return (
    <main>
      <section className="page-block" data-tone="light">
        <h1 id="content" tabIndex={-1}>
          The HR desk for the same company.
        </h1>
        <p className="lede">₹1,499 a month.</p>
        <p className="lede">Only with Field force.</p>
      </section>
      <FrameScene>
        <PeopleFrame />
        <LeaveFrame />
        <SalaryFrame />
        <LetterFrame />
        <OrgFrame />
      </FrameScene>
    </main>
  );
}
