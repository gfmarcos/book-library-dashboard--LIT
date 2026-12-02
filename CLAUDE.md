# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Comandos

- `npm run dev` — servidor de desarrollo de Vite con HMR
- `npm run build` — comprobación de tipos con `tsc` (noEmit) y después `vite build`
- `npm run preview` — sirve el build de producción

No hay linter ni framework de tests configurados. No hay `vite.config.*`: se usa la configuración por defecto de Vite.

## Arquitectura

Proyecto de Vite + Lit (web components) + TypeScript, actualmente la plantilla inicial sin personalizar apenas.

- `index.html` carga `/src/my-element.ts` como módulo y `src/index.css` como hoja global; el contenido de `<body>` es el custom element `<my-element>` con contenido en slots.
- `src/my-element.ts` define `MyElement` (`@customElement("my-element")`, `LitElement`) con estilos y plantilla en el propio componente. Los assets (`src/assets/*`) se importan como módulos; los de `public/` (p. ej. `/icons.svg`) se referencian por URL absoluta.

## Particularidades de TypeScript

`tsconfig.json` impone configuraciones que afectan a cómo se escribe el código:

- Decoradores de Lit con `experimentalDecorators` y `useDefineForClassFields: false` (necesario para que `@property` funcione; no cambiarlo).
- `erasableSyntaxOnly`: no se permiten `enum`, `namespace` ni parameter properties.
- `verbatimModuleSyntax`: usar `import type` para imports solo de tipos.
- `noUnusedLocals` / `noUnusedParameters` hacen fallar `npm run build`.
- Los imports usan extensiones explícitas permitidas (`allowImportingTsExtensions`), módulos ESM (`"type": "module"`).
