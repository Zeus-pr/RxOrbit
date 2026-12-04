import type { Metadata } from 'next';
import { pageMeta } from '@/lib/site';

export const metadata: Metadata = pageMeta(
  'Field force',
  'The day, from the tour plan to the approval. Tour plan, call, punch, and claim. The phone app is part of Field force.',
  '/field-force',
);

const DAYS = [
  ['Tour plan', 'The visits for the day are set before anyone leaves.'],
  ['Call', 'The visit is written as a call.'],
  ['Punch', 'The day is opened and closed with a punch.'],
  ['Claim', 'The fare comes from the SFC and the claim waits for approval.'],
] as const;

const PARTS = [
  'Doctors',
  'Chemists',
  'Stockists',
  'Territories',
  'SFC fares',
  'Coverage',
  'Sales',
  'Reports',
  'Exceptions',
  'Team and approvals',
  'DCR unlocks',
  'Audit log',
  'Invites',
] as const;

export default function FieldForcePage() {
  return (
    <main className="page">
      <h1 id="content" tabIndex={-1}>
        The day, from the tour plan to the approval.
      </h1>
      <ol className="sequence">
        {DAYS.map(([title, sentence]) => (
          <li key={title}>
            <h2>{title}</h2>
            <p>{sentence}</p>
          </li>
        ))}
      </ol>
      <p className="plain">The phone app is part of Field force.</p>
      <ul className="parts">
        {PARTS.map((part) => (
          <li key={part}>{part}</li>
        ))}
      </ul>
    </main>
  );
}
