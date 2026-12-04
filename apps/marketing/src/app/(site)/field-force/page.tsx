import type { Metadata } from 'next';
import Link from 'next/link';
import { BookScene } from '@/components/book-scene';
import { FrameScene } from '@/components/frame-scene';
import {
  CallFrame,
  ChemistsFrame,
  ClaimFrame,
  CoverageFrame,
  DoctorsFrame,
  FaresFrame,
  PunchFrame,
  ReportsFrame,
  SalesFrame,
  StockistsFrame,
  TerritoriesFrame,
  TourFrame,
} from '@/components/screens';
import { pageMeta } from '@/lib/site';

export const metadata: Metadata = pageMeta(
  'Field force',
  'The day, from the tour plan to the books. ₹29,999 once. Then ₹3,999 a month.',
  '/field-force',
);

export default function FieldForcePage() {
  return (
    <main>
      <section className="page-block" data-tone="light">
        <h1 id="content" tabIndex={-1}>
          The day, from the tour plan to the books.
        </h1>
      </section>
      <FrameScene>
        <TourFrame />
        <CallFrame />
        <PunchFrame />
        <ClaimFrame />
      </FrameScene>
      <BookScene>
        <DoctorsFrame />
        <ChemistsFrame />
        <StockistsFrame />
        <TerritoriesFrame />
        <FaresFrame />
        <CoverageFrame />
        <SalesFrame />
        <ReportsFrame />
      </BookScene>
      <section className="page-block" data-tone="light">
        <p className="lede">₹29,999 once. Then ₹3,999 a month.</p>
        <Link className="solid" href="/contact">
          Contact us
        </Link>
      </section>
    </main>
  );
}
