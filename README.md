# React 2026 · TypeScript — Reforzamiento, primeros pasos y testing

Apuntes y ejercicios del curso **React de cero a experto** de Fernando Herrera (DevTalles). Cada módulo tiene su propia carpeta y rama; `main` integra los módulos.

**Autor:** Edison Andrés Pérez Martínez

## Ramas

| Rama | Contenido |
| --- | --- |
| `01-reforzamiento_typescript` | Módulo 01 — JavaScript moderno y TypeScript |
| `02-primerosPasos_React` | Módulo 02 — fundamentos de React con Vite + TypeScript |
| `03-PrimerosPasosTestingReact` | Módulo 03 — testing con Vitest + Testing Library |
| `main` | Integración de los módulos 01, 02 y 03 |

## Módulo 01 — Reforzamiento (`01-Reforzamiento2025/`)

JavaScript moderno y TypeScript antes de entrar de lleno a React.

### Qué se está aprendiendo

| # | Tema | Archivo | Puntos clave |
|---|------|---------|--------------|
| 01 | Variables y tipos | `src/bases/01-const-let.ts` | `const` por defecto, tipos explícitos, inferencia, operaciones y template strings. |
| 02 | Template strings | `src/bases/02-template-string.ts` | Interpolación, expresiones, ternarios y textos multilínea. |
| 03 | Objetos e interfaces | `src/bases/03-object-literal.ts` | Objetos literales, objetos anidados, spread y creación de interfaces. |
| 04 | Arreglos | `src/bases/04-arrays.ts` | Tipado de arreglos, copias con spread, `for...of`, `map`, `filter` y `reduce`. |
| 05 | Funciones | `src/bases/05-functions.ts` | Funciones declaradas y flecha, parámetros/retorno tipados y retorno de objetos. |
| 06 | Desestructuración de objetos | `src/bases/06-obj-desestructuring.ts` | Desestructuración simple, renombrado, anidada y en parámetros. |
| 07 | Desestructuración de arreglos | `src/bases/07-array-destructuring.ts` | Posiciones, valores omitidos, `as const` y retorno tipo tupla. |
| 08 | Import/export | `src/bases/08-imp-exp.ts` | Módulos, `import type`, `find`, `filter` y datos compartidos. |
| 09 | Promesas | `src/bases/09-promesas.ts` | `Promise`, `resolve`/`reject`, `then`, `catch`, `finally` y asincronía. |
| 10 | Fetch API | `src/bases/10-fetch-api.ts` | Peticiones HTTP, encadenamiento de promesas, JSON y manipulación del DOM. |
| 11 | Async/await | `src/bases/11-async-await.ts` | Funciones asíncronas, `await`, desestructuración de respuestas y tipos de API. |

Los tipos de apoyo están en `src/data/heroes.data.ts` y `src/data/giphy.response.ts`.

### Cómo ejecutar

```bash
cd 01-Reforzamiento2025
npm install
npm run dev
npm run build   # tsc -b && vite build
npm run lint
npx tsc -b
```

Para probar otro ejercicio, abre `src/main.tsx` y deja una sola importación de `./bases/...` activa. Los ejercicios 10 y 11 requieren `VITE_GIPHY_API_KEY` en `.env.local` (ver `.env.example`).

## Módulo 02 — Primeros pasos con React (`02-PrimerosPasosReact/PrimerosPasosReact/`)

Fundamentos de React usando Vite + TypeScript.

### Qué se está aprendiendo

| # | Tema | Archivo | Puntos clave |
|---|------|---------|--------------|
| 01 | Limpieza de la plantilla | `index.html`, `src/main.tsx` | Se eliminan `App.tsx`, los CSS y assets de ejemplo; `index.html` carga `/src/main.tsx` y monta en `#root`. |
| 02 | Primer componente | `src/PrimerComponente.tsx`, `src/main.tsx` | Función que devuelve JSX, exportación `default` e importación desde el entry point. |
| 03 | Impresión de variables | `src/ComponenteTarea.tsx` | Variables fuera del componente, interpolación `{nombre}` y `join(', ')` para arreglos. |
| 04 | Condicionales y estilos en JSX | `src/ComponenteTarea.tsx` | Ternario, objeto `style={{ ... }}` y `JSON.stringify()`. |
| 05 | Componente del carrito | `src/carrito-de-compras/ContadorProducto.tsx` | Componente con botones sumar/restar y contador. |
| 06 | Props con TypeScript | `src/carrito-de-compras/ContadorProducto.tsx`, `src/PrimerComponente.tsx` | Interface `DatosProductos`, desestructuración de props y valores desde el padre. |
| 07 | Listas y `key` | `src/PrimerComponente.tsx` | Arreglo tipado, `.map()` y `key={nombreProducto}`. |
| 08 | Eventos del DOM | `src/carrito-de-compras/ContadorProducto.tsx` | `onClick` y `onMouseEnter`. |
| 09 | Hook `useState` | `src/carrito-de-compras/ContadorProducto.tsx` | Estado local `contador`, `setContador`, `handleAdd` y `handleSubtract`. |
| 10 | CSS por componente | `src/carrito-de-compras/ContadorProducto.css` | Import CSS y clases aplicadas con `className`. |

### Cómo ejecutar

```bash
cd 02-PrimerosPasosReact/PrimerosPasosReact
npm install
npm run dev
npm run build
npm run lint
npx tsc -b
```

`main.tsx` monta `PrimerComponente` en `#root`. Para probar `ComponenteTarea`, cambia el import/JSX en `main.tsx`.

## Módulo 03 — Testing con Vitest (`03-PrimerosPasosTestingReact/`)

Pruebas unitarias y de componentes sobre la app del módulo 02 usando Vitest + Testing Library.

### Qué se está aprendiendo

| Tema | Archivo / Config | Puntos clave |
| --- | --- | --- |
| Vitest | `vite.config.ts`, `package.json` | Configuración con `defineConfig` de `vitest/config`, entorno `jsdom`, scripts `test`, `test:watch` y `coverage`. |
| Vitest UI / ejecución | `package.json` | Ejecución con `vitest`, modo watch y `vitest run --coverage`. |
| Setup de pruebas | `src/test/setup.ts` | Registro de `@testing-library/jest-dom/vitest` y `cleanup` con `afterEach`. |
| Describe y Test | `src/helpers/math.helpers.test.ts` | Agrupación con `describe`, casos con `test`, patrón AAA (Arrange, Act, Assert) y aserciones con `expect`/`toBe`. |
| Pruebas de helpers | `src/helpers/math.helpers.ts` | Funciones puras `add`, `subtract`, `multiply`, `divide` cubiertas con pruebas unitarias. |
| Testing Library | `src/carrito-de-compras/ContadorProducto.test.tsx` | `render`, `screen`, `getByText`, `getAllByRole`, consultas por rol/nombre y matchers de jest-dom. |
| Eventos en pruebas | `src/carrito-de-compras/ContadorProducto.test.tsx` | Simulación de clicks con `fireEvent.click`, validación de incremento, decremento y límite en 0. |
| Snapshots | `src/ComponenteTarea.test.tsx`, `src/__snapshots__/` | `toMatchSnapshot()` para validar renderizado y detectar cambios inesperados. |
| Mock de componentes | `src/PrimerComponente.test.tsx` | `vi.mock` para reemplazar `ContadorProducto` por un componente ficticio y aislar `PrimerComponente`. |
| Props y argumentos | `src/PrimerComponente.test.tsx` | Verificación de props enviadas al mock mediante atributos/data y snapshots de argumentos renderizados. |
| Depuración en consola | `src/carrito-de-compras/ContadorProducto.test.tsx` | Uso de `screen.debug()` y `console.log` durante la depuración de pruebas. |
| Cobertura | `package.json`, `coverage/` | `@vitest/coverage-v8` e índice de cobertura HTML con `npm run coverage`. |

### Cómo ejecutar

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

## Estado

- `main` integra módulos 01, 02 y 03; las ramas de módulo se mantienen independientes para trabajo por separado.
- Módulo 01: hay errores docentes conocidos (`build`/`lint` no limpios por variables sin usar, `enum Owner` y falsos positivos react-hooks).
- Módulo 02: el ejercicio del carrito tiene errores docentes conocidos de `build`/`lint`.
- Módulo 03: `test`, `lint`, `tsc -b` y `build` pasan en el baseline.
- Los PDFs del curso no se versionan en este repositorio.
