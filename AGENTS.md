# AGENTS.md

## Layout

- Official branch is `main`; it integrates modules 01, 02 and 03. Branches `01-reforzamiento_typescript`, `02-primerosPasos_React` and `03-PrimerosPasosTestingReact` stay independent for module work.
- Independent Vite + React + TS apps, each with its own `package.json` and lockfile. Run npm commands inside the module dir, never at repo root:
  - `01-Reforzamiento2025/` — module 01: JS/TS reinforcement (React 19, Vite 6, TS 5.8). No test framework.
  - `02-PrimerosPasosReact/PrimerosPasosReact/` — module 02: React fundamentals (React 19, Vite 8, TS 6). The parent `02-PrimerosPasosReact/package-lock.json` is a tracked leftover; use the nested one. No test framework.
  - `03-PrimerosPasosTestingReact/` — module 03: module 02 app plus Vitest + Testing Library (React 19, Vite 8, TS 6, Vitest 5).
- No root CI. Root PDFs are gitignored course material.

## Commands

Module 01:

```bash
cd 01-Reforzamiento2025
npm install
npm run dev
npm run build      # tsc -b && vite build
npm run lint
npx tsc -b
```

Module 02:

```bash
cd 02-PrimerosPasosReact/PrimerosPasosReact
npm install
npm run dev
npm run build
npm run lint
npx tsc -b
```

Module 03:

```bash
cd 03-PrimerosPasosTestingReact
npm install
npm run dev
npm test
npm run test:watch
npm run coverage
npm run build
npm run lint
npx tsc -b
```

Do not invent test commands for modules 01/02. Module 03 `test`, `lint`, `tsc -b` and `build` pass on the committed baseline; modules 01/02 have known baseline failures — treat new errors as regressions.

## Module 01 workflow

- `src/bases/*.ts` are standalone course notes, not React modules. They execute top-level `console.log`, `fetch` and DOM code on import.
- To run a lesson, edit `src/main.tsx` and keep only one `./bases/...` import uncommented. `src/main.tsx` renders JSX inline; no `App.tsx`; `src/App.css` is unused.
- Giphy exercises 10/11 read `VITE_GIPHY_API_KEY` from gitignored `.env.local`; `.env.example` documents it.

## Module 02 wiring

- `index.html` → `/src/main.tsx`, the only ReactDOM entry. It mounts `<PrimerComponente />` in `<StrictMode>` into `#root`; `ComponenteTarea` is commented out in `main.tsx`.
- `src/PrimerComponente.tsx` renders a cart list using `src/carrito-de-compras/ContadorProducto.tsx` plus a plain CSS import.
- `main.tsx` imports `./PrimerComponente.js`; the `.js` extension resolving to `.tsx` is intentional under bundler resolution — don't "fix" it.
- Starter `App.tsx`, `App.css`, `index.css` and `src/assets/` were removed.

## Module 03 wiring

- App files copied from module 02 with Vitest configured.
- `vite.config.ts` uses `defineConfig` from `vitest/config`, `environment: 'jsdom'`, `setupFiles: './src/test/setup.ts'`.
- `src/test/setup.ts` imports `@testing-library/jest-dom/vitest` and registers `cleanup` after each test. Tests import `describe`, `test`/`it`, `expect` from `vitest` (no globals assumed).
- `main.tsx` mounts `<PrimerComponente />`; it imports `./PrimerComponente.js` (intentional bundler resolution).
- Add new tests beside the component/helper they cover. Existing tests: `math.helpers.test.ts`, `ContadorProducto.test.tsx`, `ComponenteTarea.test.tsx`, `PrimerComponente.test.tsx`.

## TypeScript / lint

- All modules: `verbatimModuleSyntax`, `noUnusedLocals`, `noUnusedParameters`, `erasableSyntaxOnly`, `allowImportingTsExtensions`, `noFallthroughCasesInSwitch`. Use `import type { ... }`; `enum`, namespaces and parameter properties are rejected.
- Module 01: `strict: true`, `noUncheckedSideEffectImports`. Modules 02/03: `strict` off.
- ESLint flat config applies recommended JS/TS, react-hooks and react-refresh rules to `**/*.{ts,tsx}` and ignores `dist`.

## Known baseline failures

- Module 01: unused vars in some `src/bases/*.ts`; `enum Owner` in `src/data/heroes.data.ts` violates `erasableSyntaxOnly`; react-hooks false positives from local `useContextt`/`useState` names.
- Module 02: unused `cantidadProducto` in `src/carrito-de-compras/ContadorProducto.tsx` breaks build/lint.
- Module 03: clean baseline.
