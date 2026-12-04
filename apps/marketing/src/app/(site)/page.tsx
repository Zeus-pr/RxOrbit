import type { Metadata } from 'next';
import Link from 'next/link';
import { BookScene } from '@/components/book-scene';
import { EnterLine, PhotoEnter } from '@/components/enter-once';
import { FrameScene } from '@/components/frame-scene';
import { OpeningScene } from '@/components/opening-scene';
import {
  CallFrame,
  ChemistsFrame,
  ClaimFrame,
  CoverageFrame,
  DoctorsFrame,
  FaresFrame,
  OrgFrame,
  PunchFrame,
  ReportsFrame,
  SalesFrame,
  StockistsFrame,
  TerritoriesFrame,
  TourFrame,
} from '@/components/screens';
import { pageMeta } from '@/lib/site';

export const metadata: Metadata = pageMeta(
  'Field force software for pharmaceutical companies · RxOrbit',
  'Field force software for pharmaceutical companies. ₹29,999 once. Then ₹3,999 a month. A company is added after you write to RxOrbit.',
  '/',
);

export default function HomePage() {
  return (
    <main className="home-main">
      <OpeningScene>
        <h1 id="content" tabIndex={-1}>
          Field force software for pharmaceutical companies.
        </h1>
        <p className="hero-price">₹29,999 once. Then ₹3,999 a month.</p>
        <div className="hero-actions">
          <Link className="solid" href="/contact">
            Contact us
          </Link>
          <a className="ghost" href="#the-day">
            See the day
          </a>
        </div>
      </OpeningScene>
      <FrameScene id="the-day">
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
      <section className="hr-band" data-tone="light">
        <EnterLine>The HR desk for the same company.</EnterLine>
        <p className="hr-price">₹1,499 a month.</p>
        <p className="hr-price">Only with Field force.</p>
        <OrgFrame />
      </section>
      <section className="photo-band" data-tone="dark">
        <PhotoEnter src="/chemist.jpg" alt="A representative at a chemist counter in daylight." />
        <p className="close-line">A company is added after you write in.</p>
        <Link className="solid" href="/contact">
          Contact us
        </Link>
      </section>
    </main>
  );
}
