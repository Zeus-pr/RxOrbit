import base from '@rxorbit/config/eslint';

export default [
  ...base,
  { ignores: ['next-env.d.ts', '.next/**', 'out/**', 'motion-src/**', 'public/**'] },
];
