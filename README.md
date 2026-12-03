# Grupo Running

Calendario de carreras de Puerto Montt y alrededores, con votación de asistencia.

Repositorio: https://github.com/DavNat13/Grupo-Running

## Stack

Next.js (App Router) con TypeScript estricto, Tailwind CSS, Supabase (Postgres), zod, Vitest, Playwright, bot en GitHub Actions y despliegue en Vercel. Detalle en [docs/02-stack.md](docs/02-stack.md).

## Documentación

| Documento | Contenido |
|---|---|
| [AGENTS.md](AGENTS.md) | Instrucciones para OpenCode y agentes |
| [docs/00-reglas-de-oro.md](docs/00-reglas-de-oro.md) | Reglas que no se negocian |
| [docs/01-requisitos.md](docs/01-requisitos.md) | Funcionalidades y alcance |
| [docs/02-stack.md](docs/02-stack.md) | Tecnologías y motivos |
| [docs/03-arquitectura.md](docs/03-arquitectura.md) | Carpetas, datos, flujo y bot |
| [docs/04-ui-ux.md](docs/04-ui-ux.md) | Diseño, tarjetas, iconos y accesibilidad |
| [docs/05-seguridad.md](docs/05-seguridad.md) | Amenazas y controles |
| [docs/06-fases.md](docs/06-fases.md) | Fases, tareas y criterios de cierre |
| [docs/07-orquestacion.md](docs/07-orquestacion.md) | Cómo colaboran Astra, Sol y DeepSeek |
| [docs/08-agentes-y-skills.md](docs/08-agentes-y-skills.md) | Agentes y skills a usar |
| [docs/09-bitacora.md](docs/09-bitacora.md) | Registro de decisiones y cambios |

## Estado

Fase 0: base del repositorio. Ver [docs/06-fases.md](docs/06-fases.md).

## Puesta en marcha

Requiere Node.js `^20.9.0 || >=21.1.0`.

```bash
npm ci
npm run dev
```

Para compilar y servir la versión de producción:

```bash
npm run build
npm start
```

## Comandos

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor local. |
| `npm run lint` | ESLint y verificación de formato con Prettier. |
| `npm run format` | Escribe el formato con Prettier. |
| `npm run typecheck` | Genera los tipos de Next con `next typegen` y revisa con `tsc --noEmit`. |
| `npm test` | Pruebas unitarias con Vitest (`tests/unit`). |
| `npm run test:e2e` | Pruebas end-to-end con Playwright (`tests/e2e`) en 360 px y escritorio. |
| `npm run build` | Compila la versión de producción. |
| `npm start` | Sirve la versión compilada. |

Antes de correr `npm run test:e2e` por primera vez, instala el navegador de Playwright: `npx playwright install chromium`. Playwright levanta el servidor de desarrollo por su cuenta en el puerto 3100; si ya hay uno en ese puerto, lo reutiliza.

El chequeo de tipos usa TypeScript 7.0.2, instalado como `typescript7`. El paquete `typescript` apunta a la API 6.0 (`@typescript/typescript6`) porque ESLint todavía la necesita y porque `next build` resuelve esa API y su compilador; como además trae su propio `tsc`, `npm run typecheck` invoca el binario de `typescript7` de forma explícita. El motivo está en [docs/09-bitacora.md](docs/09-bitacora.md).

Prettier revisa solo código y configuración. La documentación (`*.md`), los generados (`.next/`, `next-env.d.ts`, `*.tsbuildinfo`), el lockfile y `opencode.json` quedan fuera según `.prettierignore`; el motivo está en [docs/09-bitacora.md](docs/09-bitacora.md). La CI se configura en la tarea F0-05 de la fase 0.
