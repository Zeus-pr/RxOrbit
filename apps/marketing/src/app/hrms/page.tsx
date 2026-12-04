import type { Metadata } from 'next';
import { pageMeta } from '@/lib/site';

export const metadata: Metadata = pageMeta(
  'HRMS',
  'The HR desk for the same company. ₹1,499 a month, only with Field force.',
  '/hrms',
);

const DESK = [
  'People',
  'Attendance settings',
  'Leave',
  'Salary structure',
  'Appointment letter',
  'Org chart',
] as const;

export default function HrmsPage() {
  return (
    <main className="page">
      <h1 id="content" tabIndex={-1}>
        The HR desk for the same company.
      </h1>
      <p className="lede">₹1,499 a month, only with Field force.</p>
      <ul className="parts">
        {DESK.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className="plain">
        HRMS does not include recruitment, a training catalogue, or a biometric terminal.
      </p>
    </main>
  );
}
