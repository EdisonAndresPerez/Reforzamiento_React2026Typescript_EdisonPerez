# React 2026 · TypeScript — Módulo 03 (Testing)

Rama independiente `03-PrimerosPasosTestingReact`. Contiene la app del módulo 02 en `03-PrimerosPasosTestingReact/` con pruebas unitarias y de componentes usando Vitest + Testing Library.

**Autor:** Edison Andrés Pérez Martínez

## Ramas

| Rama | Contenido |
| --- | --- |
| `01-reforzamiento_typescript` | Módulo 01 — JavaScript moderno y TypeScript |
| `02-primerosPasos_React` | Módulo 02 — fundamentos de React con Vite + TypeScript |
| `03-PrimerosPasosTestingReact` | Módulo 03 — testing con Vitest (rama actual) |
| `main` | Integración de los módulos 01 y 02; no incluye el 03 |

## Qué se está aprendiendo

| Tema | Archivo / Config | Puntos clave |
| --- | --- | --- |
| Vitest | `vite.config.ts`, `package.json` | Configuración con `defineConfig` de `vitest/config`, entorno `jsdom`, scripts `test`, `test:watch` y `coverage`. |
| Setup de pruebas | `src/test/setup.ts` | Registro de `@testing-library/jest-dom/vitest` y `cleanup` con `afterEach`. |
| Describe y Test | `src/helpers/math.helpers.test.ts` | Agrupación con `describe`, casos con `test`, patrón AAA (Arrange, Act, Assert) y aserciones con `expect`/`toBe`. |
| Pruebas de helpers | `src/helpers/math.helpers.ts` | Funciones puras `add`, `subtract`, `multiply`, `divide` cubiertas con pruebas unitarias. |
| Testing Library | `src/carrito-de-compras/ContadorProducto.test.tsx` | `render`, `screen`, `getByText`, `getAllByRole`, consultas por rol/nombre y matchers de jest-dom. |
| Eventos en pruebas | `src/carrito-de-compras/ContadorProducto.test.tsx` | Simulación de clicks con `fireEvent.click`, validación de incremento, decremento y límite en 0. |
| Snapshots | `src/ComponenteTarea.test.tsx`, `src/__snapshots__/` | `toMatchSnapshot()` para validar renderizado de componentes y detectar cambios inesperados. |
| Mock de componentes | `src/PrimerComponente.test.tsx` | `vi.mock` para reemplazar `ContadorProducto` por un componente ficticio y aislar `PrimerComponente`. |
| Props y renderizado | `src/PrimerComponente.test.tsx` | Verificación de cantidad de hijos, título, nombres y props enviadas al componente mockeado. |
| Cobertura | `package.json`, `coverage/` | Ejecución con `vitest run --coverage` usando `@vitest/coverage-v8` e índice de cobertura HTML. |

## Estructura

```text
03-PrimerosPasosTestingReact/
├── coverage/                     # reporte de cobertura generado
├── public/
├── src/
│   ├── carrito-de-compras/
│   │   ├── ContadorProducto.css
│   │   ├── ContadorProducto.test.tsx
│   │   └── ContadorProducto.tsx
│   ├── helpers/
│   │   ├── math.helpers.test.ts
│   │   └── math.helpers.ts
│   ├── test/
│   │   └── setup.ts
│   ├── __snapshots__/
│   ├── ComponenteTarea.test.tsx
│   ├── ComponenteTarea.tsx
│   ├── main.tsx
│   ├── PrimerComponente.test.tsx
│   └── PrimerComponente.tsx
├── package.json
└── vite.config.ts
```

## Cómo ejecutar

```bash
cd 03-PrimerosPasosTestingReact
npm install
npm run dev         # Vite dev server
npm test            # Vitest
npm run test:watch  # Vitest en modo watch
npm run coverage    # Vitest con cobertura
npm run build       # tsc -b && vite build
npm run lint        # eslint .
npx tsc -b          # typecheck
```

## Notas

- `main.tsx` monta `<PrimerComponente />` en `#root`; `ComponenteTarea` está disponible pero no montado por defecto.
- La carpeta `coverage/` contiene el reporte HTML generado por Vitest; puede regenerarse con `npm run coverage`.
- Los PDFs de curso en la raíz están ignorados por Git; no son código de esta rama.
