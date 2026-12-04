# Web layout (apps/web + packages/ui + packages/config)

- **shadcn/ui components live in `packages/ui`** (`packages/ui/components.json`), exported as `@rxorbit/ui`:
  - `@rxorbit/ui/components/<name>` (e.g. `button`, `card`), `@rxorbit/ui/lib/utils` (`cn`), `@rxorbit/ui/hooks/<name>`, `@rxorbit/ui/globals.css`.
  - Add components: `source scripts/env.sh && cd packages/ui && pnpm dlx shadcn@latest add <component>`. Record the source/license in `docs/UI-SOURCES.md`.
- **apps/web consumes packages/ui**: `transpilePackages: ['@rxorbit/ui', '@rxorbit/contracts']` in `next.config.ts`; `src/app/globals.css` imports `@rxorbit/ui/globals.css` and `@source`s `packages/ui/src` so Tailwind sees its classes. App-only components go in `apps/web/src/components`.
- **packages/config** shares everything else:
  - tsconfig: `@rxorbit/config/tsconfig/{base,nextjs,node,library}.json`
  - ESLint (flat): `@rxorbit/config/eslint`
  - Prettier: `@rxorbit/config/prettier` (root `package.json#prettier`)
  - Tailwind v4 preset (CSS-first): `@rxorbit/config/tailwind/theme.css`, imported by `packages/ui/src/globals.css`. Design tokens (#3) go here / in `packages/ui/src/globals.css`.
- Fonts: Google Sans copied to `apps/web/public/fonts`, loaded with `next/font/local` (#3).
- API: `apps/web/src/lib/api.ts` typed client from `@rxorbit/contracts`; mock mode via `@rxorbit/contracts/mocks` (see `docs/API-CONVENTIONS.md`).

> Known quirk: the shadcn CLI may write `import { cn } from 'cn'` in packages/ui. Change it to `'../lib/utils'` (typecheck catches it).
