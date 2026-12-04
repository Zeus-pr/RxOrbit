import Link from 'next/link';
import { Mark } from '@/components/mark';

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="legal-header">
        <div className="header-inner">
          <Link className="mark-home" href="/" aria-label="RxOrbit">
            <Mark />
          </Link>
        </div>
      </header>
      {children}
    </>
  );
}
