# AGENTS.md

Guía para agentes de código (OpenCode, Claude Code y otros) que trabajen en este repositorio.

## Resumen del proyecto

Dashboard de una biblioteca de libros construido con **Vite + Lit 3 + TypeScript**. No usa framework de UI: son web components nativos basados en `LitElement`.

## Comandos

- `npm install` — instala dependencias.
- `npm run dev` — servidor de desarrollo de Vite con HMR.
- `npm run build` — comprobación de tipos con `tsc` (sin emitir) y después `vite build`. **Es la verificación obligatoria antes de dar una tarea por terminada.**
- `npm run preview` — sirve el build de producción.

No hay linter, framework de tests ni `vite.config.*`; se usa la configuración por defecto de Vite.

## Estructura

- `index.html` — documento de entrada. Carga la hoja global y los módulos de componentes; el `<body>` contiene ejemplos de `<book-card>`.
- `src/main.ts` — entrypoint de la aplicación, actualmente vacío.
- `src/componets/BookCard.ts` — componente `<book-card>`: props `title`, `author`, `year`, `bestseller`; emite el evento `book-selected`.
- `src/componets/BookList.ts` — componente `<book-list>`: recibe `books`, mantiene `selectedBook` y escucha `book-selected`. Todavía no está montado en `index.html`.
- `src/index.css` — estilos globales.
- `src/assets/` — assets que se importan como módulos.
- `public/` — assets estáticos referenciados por URL absoluta (por ejemplo `/icons.svg`).

La carpeta se llama `componets` (con typo). **No renombrarla ni mover archivos sin actualizar todos los imports y `index.html`.**

## Estado actual y trabajo en curso

El proyecto está en transición desde la plantilla inicial de Lit:

- `src/my-element.ts` era la demo inicial y está eliminado en el árbol de trabajo.
- `index.html` todavía referencia `/src/my-element.ts`, que ya no existe.
- `src/main.ts` está vacío y sin trackear en git.
- `BookList` aún no se importa desde ningún entrypoint.

No asumas que la plantilla original sigue viva. Antes de "arreglar" estos puntos, confirma que la tarea lo pide.

Bugs conocidos, pendientes de que se soliciten explícitamente:

- `BookCard`: `font-weight: 0.8rem` debería ser `font-size`.
- `BookList`: la línea de `Year` está duplicada en la vista de detalle.

## Convenciones de Lit

- Nombre de etiqueta en kebab-case (`book-card`) y clase/archivo en PascalCase (`BookCard.ts`).
- Registrar con `@customElement("book-card")` y extender `LitElement`.
- Estilos encapsulados en el bloque `static styles` usando `css`; los estilos globales van en `src/index.css`.
- Props con `@property({ type: ... })`; estado interno con `@state()`.
- Pasar objetos/valores por propiedad, no por atributo: `.title=${book.title}`, `.bestseller=${book.bestseller}`.
- Comunicación hijo → padre con `CustomEvent` y `bubbles: true`, `composed: true` para atravesar el shadow DOM.
- Declarar siempre el tipo global del componente:

```ts
declare global {
  interface HTMLElementTagNameMap {
    "book-card": BookCard;
  }
}
```

## Restricciones de TypeScript

`tsconfig.json` impone reglas que afectan a cómo se escribe el código:

- Decoradores con `experimentalDecorators: true` y `useDefineForClassFields: false`. **No cambiar `useDefineForClassFields`**: rompe `@property`.
- `erasableSyntaxOnly: true`: no usar `enum`, `namespace` ni parameter properties.
- `verbatimModuleSyntax: true`: usar `import type` para imports que solo son tipos.
- `noUnusedLocals` y `noUnusedParameters`: cualquier local o parámetro sin usar hace fallar `npm run build`.
- `moduleResolution: "bundler"`, `allowImportingTsExtensions: true` y `"type": "module"`: ESM con extensiones explícitas cuando aplique.
- `include: ["src"]`: el código de la app vive en `src/`.

## Reglas de trabajo

- No editar `node_modules/` ni `dist/`.
- No añadir dependencias, frameworks, linters o tests sin pedirlo.
- Mantener el estilo existente: comillas dobles, punto y coma y sangría de 2 espacios.
- Al cambiar un componente, revisar también `index.html` y los imports afectados.
- Antes de terminar, ejecutar `npm run build` y corregir cualquier error de tipos o import roto.
