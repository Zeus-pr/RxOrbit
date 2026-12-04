import type { ReactNode } from 'react';

export function Screen({
  kicker,
  title,
  children,
}: {
  kicker?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <article className="screen">
      <header className="screen-bar">
        <div>
          {kicker ? <p className="kicker">{kicker}</p> : null}
          <h3>{title}</h3>
        </div>
        <span className="sample-tag">Sample</span>
      </header>
      <div className="screen-body">{children}</div>
    </article>
  );
}

function Rows({ rows }: { rows: readonly (readonly [string, string])[] }) {
  return (
    <div className="kv-list">
      {rows.map(([label, value]) => (
        <div className="kv" key={label}>
          <span>{label}</span>
          <span>{value}</span>
        </div>
      ))}
    </div>
  );
}

function Table({ headers, rows }: { headers: readonly string[]; rows: readonly string[][] }) {
  return (
    <div className="table-scroll">
      <table className="grid-table">
        <thead>
          <tr>
            {headers.map((header) => (
              <th key={header} scope="col">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.join('|')}>
              {row.map((cell, index) => (
                <td key={`${headers[index]}-${cell}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function TourFrame() {
  return (
    <Screen kicker="Tour plan" title="Tour Plans">
      <p className="screen-note">Approved Tour Plans</p>
      <Rows
        rows={[
          ['Date', '4 Dec'],
          ['Work type', 'Field work'],
          ['Territory', 'Sample HQ'],
          ['Doctors to visit', 'Sample doctor'],
          ['Chemists to visit', 'Sample chemist'],
        ]}
      />
    </Screen>
  );
}

export function CallFrame() {
  return (
    <Screen kicker="The call" title="DCR">
      <Rows
        rows={[
          ['Date', '4 Dec'],
          ['Worked on', 'Field work'],
          ['Territory', 'Sample HQ'],
          ['Calls', '1'],
        ]}
      />
      <div className="call">
        <p>Sample doctor</p>
        <p>10:40 · Detailed Sample product</p>
        <p>Samples Sample product ×2</p>
        <p>POB Sample ₹1,200</p>
      </div>
    </Screen>
  );
}

export function PunchFrame() {
  return (
    <Screen kicker="Punch" title="Today">
      <p className="screen-note">On the field</p>
      <Rows
        rows={[
          ['Punch in', '09:12'],
          ['Visit', 'Sample doctor'],
          ['Check in', 'Sample doctor'],
          ['Punch out', '18:04'],
        ]}
      />
      <p className="screen-note">
        GPS is captured only at punch in, each visit and punch out. No tracking in between.
      </p>
    </Screen>
  );
}

export function ClaimFrame({ kicker = 'The claim' }: { kicker?: string }) {
  return (
    <Screen kicker={kicker} title="Expenses">
      <p className="screen-note">March · Submitted</p>
      <Rows
        rows={[
          ['Travel', 'Sample ₹840'],
          ['Daily allowance', 'Sample ₹500'],
          ['Hotel', 'Sample ₹1,800'],
          ['Status', 'Submitted'],
        ]}
      />
      <p className="screen-note">Submitted for approval</p>
    </Screen>
  );
}

export function DoctorsFrame() {
  return (
    <Screen title="Doctors">
      <Table
        headers={['Name', 'HQ', 'Territory', 'Specialty', 'Category']}
        rows={[['Sample doctor', 'Sample HQ', 'Sample territory', 'Cardiology', 'A']]}
      />
    </Screen>
  );
}

export function ChemistsFrame() {
  return (
    <Screen title="Chemists">
      <Table
        headers={['Name', 'HQ', 'Territory', 'GSTIN', 'Drug licence no.']}
        rows={[['Sample chemist', 'Sample HQ', 'Sample territory', 'Sample GSTIN', 'Sample DL']]}
      />
    </Screen>
  );
}

export function StockistsFrame() {
  return (
    <Screen title="Stockists">
      <Table
        headers={['Name', 'Territory', 'GSTIN', 'Drug licence no.']}
        rows={[['Sample stockist', 'Sample territory', 'Sample GSTIN', 'Sample DL']]}
      />
    </Screen>
  );
}

export function TerritoriesFrame() {
  return (
    <Screen title="Territories">
      <p className="screen-note">Organization tree</p>
      <Rows
        rows={[
          ['Sample region', 'RBM HQ'],
          ['Sample area', 'ABM HQ'],
          ['Sample HQ', 'BM HQ'],
        ]}
      />
      <p className="screen-note">Places</p>
    </Screen>
  );
}

export function FaresFrame() {
  return (
    <Screen title="SFC">
      <p className="screen-note">TA/DA · Rate Sample ₹12.00 per km</p>
      <Table
        headers={['From place', 'To place', 'Distance one way (km)', 'DA']}
        rows={[['Sample HQ', 'Sample territory', 'Sample 24', 'Sample ₹480']]}
      />
    </Screen>
  );
}

export function CoverageFrame() {
  return (
    <Screen title="Coverage">
      <p className="screen-note">Must-see list (MSL) doctors for the month.</p>
      <Table
        headers={['Coverage', 'MSL size', 'Doctors seen', 'Frequency compliance', 'Missed doctors']}
        rows={[['Sample 72%', 'Sample 40', 'Sample 29', 'Sample 61%', 'Sample 28%']]}
      />
    </Screen>
  );
}

export function SalesFrame() {
  return (
    <Screen title="Sales">
      <p className="screen-note">Set targets</p>
      <Table
        headers={['Primary sales', 'Primary target', 'Secondary sales', 'Secondary target']}
        rows={[['Sample ₹4,80,000', 'Sample ₹6,00,000', 'Sample ₹3,10,000', 'Sample ₹4,00,000']]}
      />
    </Screen>
  );
}

export function ReportsFrame() {
  return (
    <Screen title="Reports">
      <p className="screen-note">Field activity</p>
      <Rows
        rows={[
          ['Call average', 'Sample 8'],
          ['DCR compliance', 'Sample 94%'],
          ['Tour plan adherence', 'Sample 88%'],
          ['Doctor coverage', 'Sample 72%'],
          ['Product detailing', 'Sample product'],
        ]}
      />
    </Screen>
  );
}

export function PeopleFrame() {
  return (
    <Screen title="People">
      <Table
        headers={['Name', 'Code', 'Designation', 'Role', 'Status']}
        rows={[['Sample name', 'Sample E-014', 'Sample designation', 'Business Manager', 'Active']]}
      />
      <p className="screen-note">New employee</p>
    </Screen>
  );
}

export function LeaveFrame() {
  return (
    <Screen title="Leave">
      <p className="screen-note">Days by type</p>
      <Rows
        rows={[
          ['Casual', 'Sample 4'],
          ['Earned', 'Sample 12'],
          ['Status', 'Approved'],
        ]}
      />
    </Screen>
  );
}

export function SalaryFrame() {
  return (
    <Screen title="Salary structure">
      <Rows
        rows={[
          ['Person', 'Sample name'],
          ['Yearly cost to company', 'Sample ₹6,00,000'],
          ['Basic, monthly', 'Sample ₹25,000'],
          ['HRA, monthly', 'Sample ₹10,000'],
          ['Special allowance, monthly', 'Sample ₹15,000'],
        ]}
      />
    </Screen>
  );
}

export function LetterFrame() {
  return (
    <Screen title="Appointment letter">
      <div className="letter">
        <p className="screen-note">Sample company</p>
        <h4>Appointment confirmation</h4>
        <p>Dear Sample name,</p>
        <p>
          This confirms your appointment as Sample designation in Sample department, joining on
          Sample 1 Apr. Your employee code is Sample E-014.
        </p>
      </div>
    </Screen>
  );
}

const ORG = [
  ['Sample director', 'Director'],
  ['Sample ZBM', 'Zonal Business Manager'],
  ['Sample RBM', 'Regional Business Manager'],
  ['Sample ABM', 'Area Business Manager'],
  ['Sample BM', 'Business Manager'],
] as const;

export function OrgFrame() {
  return (
    <Screen title="Organizational chart">
      <div className="org">
        {ORG.map(([name, role], index) => (
          <div className="org-step" key={role}>
            {index > 0 ? <span className="org-link" /> : null}
            <div className="org-node">
              <p>{name}</p>
              <p>{role}</p>
            </div>
          </div>
        ))}
      </div>
    </Screen>
  );
}
