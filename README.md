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

Requiere Node.js 20.9 o superior.

```bash
npm ci
npm run dev
```

Para compilar y servir la versión de producción:

```bash
npm run build
npm start
```

Lint, pruebas y CI se configuran en las tareas F0-02, F0-03 y F0-05 de la fase 0.
