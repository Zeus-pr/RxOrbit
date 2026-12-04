import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as s from '../src/schema';
import { rolePermissionMatrix } from '../src/role-permissions-sql';
import { CAMP_WORK_TYPES, DEFAULT_WORK_TYPES } from '../src/work-types';
import { DEMO_COMPANY_ID as C, ROLE_DEFS, T, U, roleId, seedIds } from '../src/seed-data';

// Demo data only (same guard as apps/api/scripts/seed-auth.mts). No override on purpose.
if (process.env.NODE_ENV === 'production') throw new Error('db seed is dev/CI only');
const url = process.env.DIRECT_URL;
if (!url) throw new Error('DIRECT_URL (direct owner connection, migrations only) is required');
const pool = new Pool({ connectionString: url });
const db = drizzle(pool, { schema: s });

/** Single source of truth: DEFAULT_ROLE_PERMISSIONS (same matrix as migration 0019). */
const PERMS = rolePermissionMatrix();

await db.transaction(async (tx) => {
  await tx
    .insert(s.companies)
    .values({ id: C, name: 'Company', slug: 'demo' })
    .onConflictDoNothing();
  await tx
    .insert(s.roles)
    .values(
      ROLE_DEFS.map((r, i) => ({
        id: roleId(i),
        companyId: C,
        key: r.key,
        name: r.name,
        rank: r.rank,
        permissions: PERMS[r.key]!,
      })),
    )
    .onConflictDoNothing();
  const terr = [
    {
      id: T.national,
      parentId: null,
      level: 'national',
      code: 'NAT',
      name: 'Country',
      path: T.national,
    },
    {
      id: T.zone,
      parentId: T.national,
      level: 'zone',
      code: 'Z1',
      name: 'Zone One',
      path: `${T.national}.${T.zone}`,
    },
    {
      id: T.region,
      parentId: T.zone,
      level: 'region',
      code: 'R1',
      name: 'Region One',
      path: `${T.national}.${T.zone}.${T.region}`,
    },
    {
      id: T.area,
      parentId: T.region,
      level: 'area',
      code: 'A1',
      name: 'Area One',
      path: `${T.national}.${T.zone}.${T.region}.${T.area}`,
    },
    {
      id: T.hq,
      parentId: T.area,
      level: 'headquarter',
      code: 'DEMO-HQ',
      name: 'Headquarters One',
      path: `${T.national}.${T.zone}.${T.region}.${T.area}.${T.hq}`,
      centroid: null,
    },
    {
      id: T.otherArea,
      parentId: T.region,
      level: 'area',
      code: 'A2',
      name: 'Area Two',
      path: `${T.national}.${T.zone}.${T.region}.${T.otherArea}`,
    },
  ] as const;
  await tx
    .insert(s.territories)
    .values(terr.map((t) => ({ ...t, companyId: C })))
    .onConflictDoNothing();

  // One user per hierarchy role (reporting line via manager_id) plus the system admin.
  // role = index into ROLE_DEFS.
  const people = [
    {
      id: U.sysadmin,
      email: 'sysadmin@example.com',
      name: 'Sam System Admin',
      code: 'SYS001',
      role: 5,
      terr: T.national,
      mgr: null,
    },
    {
      id: U.director,
      email: 'director@example.com',
      name: 'Dipa Director',
      code: 'DIR001',
      role: 4,
      terr: T.national,
      mgr: null,
    },
    {
      id: U.vp,
      email: 'vp@example.com',
      name: 'Vikram VP',
      code: 'VP001',
      role: 8,
      terr: T.national,
      mgr: U.director,
    },
    {
      id: U.gm,
      email: 'gm@example.com',
      name: 'Gita GM',
      code: 'GM001',
      role: 7,
      terr: T.national,
      mgr: U.vp,
    },
    {
      id: U.sm,
      email: 'sm@example.com',
      name: 'Sanjay Sales Manager',
      code: 'SM001',
      role: 6,
      terr: T.national,
      mgr: U.gm,
    },
    {
      id: U.zonal,
      email: 'zbm@example.com',
      name: 'Zubin ZBM',
      code: 'ZBM001',
      role: 3,
      terr: T.zone,
      mgr: U.sm,
    },
    {
      id: U.regional,
      email: 'rbm@example.com',
      name: 'Rina RBM',
      code: 'RBM001',
      role: 2,
      terr: T.region,
      mgr: U.zonal,
    },
    {
      id: U.area,
      email: 'abm@example.com',
      name: 'Arup ABM',
      code: 'ABM001',
      role: 1,
      terr: T.area,
      mgr: U.regional,
    },
    {
      id: U.rep,
      email: 'bm@example.com',
      name: 'Demo BM',
      code: 'BM001',
      role: 0,
      terr: T.hq,
      mgr: U.area,
    },
    {
      id: U.otherRep,
      email: 'bm2@example.com',
      name: 'Sourav BM',
      code: 'BM002',
      role: 0,
      terr: T.otherArea,
      mgr: U.regional,
    },
    // Outside the hierarchy: no manager, no territory (domain-wide read via permissions).
    {
      id: U.dh,
      email: 'dh@example.com',
      name: 'Dev Distribution Head',
      code: 'DH001',
      role: 9,
      terr: null,
      mgr: null,
    },
    {
      id: U.accountant,
      email: 'accountant@example.com',
      name: 'Anita Accountant',
      code: 'ACC001',
      role: 10,
      terr: null,
      mgr: null,
    },
  ];
  await tx
    .insert(s.users)
    .values(
      people.map((p) => ({
        id: p.id,
        companyId: C,
        email: p.email,
        name: p.name,
        employeeCode: p.code,
        managerId: p.mgr,
      })),
    )
    .onConflictDoNothing();
  await tx
    .insert(s.userRoles)
    .values(people.map((p) => ({ companyId: C, userId: p.id, roleId: roleId(p.role) })))
    .onConflictDoNothing();
  await tx
    .insert(s.userTerritories)
    .values(
      people.flatMap((p) => (p.terr ? [{ companyId: C, userId: p.id, territoryId: p.terr }] : [])),
    )
    .onConflictDoNothing();

  const { id } = seedIds;
  await tx
    .insert(s.specialties)
    .values([
      { id: id('4', 1), companyId: C, code: 'GP', name: 'General Physician' },
      { id: id('4', 2), companyId: C, code: 'CARD', name: 'Cardiologist' },
    ])
    .onConflictDoNothing();
  await tx
    .insert(s.doctorCategories)
    .values([
      { id: id('5', 1), companyId: C, code: 'A', name: 'Grade A', visitsPerCycle: 3 },
      { id: id('5', 2), companyId: C, code: 'B', name: 'Grade B', visitsPerCycle: 2 },
      { id: id('5', 3), companyId: C, code: 'C', name: 'Grade C', visitsPerCycle: 1 },
    ])
    .onConflictDoNothing();
  await tx
    .insert(s.workTypes)
    .values([
      {
        id: id('9', 1),
        companyId: C,
        code: 'FW-HQ',
        name: 'Field work (HQ)',
        kind: 'field',
        countsAsFieldDay: true,
        allowanceBand: 'hq',
        requiresLocation: true,
      },
      {
        id: id('9', 2),
        companyId: C,
        code: 'FW-EXHQ',
        name: 'Field work (ex-HQ)',
        kind: 'field',
        countsAsFieldDay: true,
        allowanceBand: 'ex_hq',
        requiresLocation: true,
      },
      {
        id: id('9', 3),
        companyId: C,
        code: 'FW-OS',
        name: 'Field work (outstation)',
        kind: 'field',
        countsAsFieldDay: true,
        allowanceBand: 'outstation',
        requiresLocation: true,
      },
      { id: id('9', 4), companyId: C, code: 'MEET', name: 'Meeting', kind: 'non_field' },
      { id: id('9', 5), companyId: C, code: 'TRANSIT', name: 'Transit', kind: 'non_field' },
      { id: id('9', 6), companyId: C, code: 'LEAVE', name: 'Leave', kind: 'leave' },
      { id: id('9', 7), companyId: C, code: 'HOLIDAY', name: 'Holiday', kind: 'holiday' },
    ])
    .onConflictDoNothing();
  // Standard codes (same as migration 0026 / prod). The legacy demo codes above stay for existing tests.
  await tx
    .insert(s.workTypes)
    .values([...DEFAULT_WORK_TYPES, ...CAMP_WORK_TYPES].map((w) => ({ ...w, companyId: C })))
    .onConflictDoNothing();
  const addr = { city: 'Kolkata', state: 'Region One', pincode: '700004' };
  await tx
    .insert(s.doctors)
    .values([
      {
        id: id('6', 1),
        companyId: C,
        territoryId: T.hq,
        code: 'ARIDOC000001',
        name: 'Dr. A. Sen',
        qualification: 'MBBS, MD',
        specialtyId: id('4', 2),
        categoryId: id('5', 1),
        registrationNo: 'WBMC-12345',
        location: { x: 88.3712, y: 22.6011 },
        geofenceRadiusM: 100,
        ...addr,
      },
      {
        id: id('6', 2),
        companyId: C,
        territoryId: T.otherArea,
        code: 'ARIDOC000002',
        name: 'Dr. B. Roy',
        qualification: 'MBBS',
        specialtyId: id('4', 1),
        categoryId: id('5', 2),
        ...addr,
      },
    ])
    .onConflictDoNothing();
  await tx
    .insert(s.chemists)
    .values([
      {
        id: id('7', 1),
        companyId: C,
        territoryId: T.hq,
        code: 'ARICHM000001',
        name: 'Sen Medical Hall',
        drugLicenseNo: 'WB/KOL/20B-1',
        ...addr,
      },
    ])
    .onConflictDoNothing();
  await tx
    .insert(s.stockists)
    .values([
      {
        id: id('8', 1),
        companyId: C,
        territoryId: T.region,
        code: 'ARISTK000001',
        name: 'Example Distributors',
        gstin: '19ABCDE1234F1Z5',
        ...addr,
      },
    ])
    .onConflictDoNothing();
});
await pool.end();
console.log('seeded demo company');
