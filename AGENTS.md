# AGENTS.md

Instrucciones para OpenCode y cualquier agente que trabaje en este repositorio.

## Contexto

Página para 5 amigos de Puerto Montt: calendario de carreras y votación de asistencia. Stack: Next.js con TypeScript, Supabase, Tailwind, zod, Vitest, Playwright, bot en GitHub Actions y despliegue en Vercel.

Leer antes de empezar cualquier tarea:

1. [docs/00-reglas-de-oro.md](docs/00-reglas-de-oro.md): reglas que no se negocian.
2. [docs/06-fases.md](docs/06-fases.md): la tarea y su criterio de cierre.
3. [docs/07-orquestacion.md](docs/07-orquestacion.md): cómo se traspasa y se revisa.
4. [docs/08-agentes-y-skills.md](docs/08-agentes-y-skills.md): qué agente y qué skill usar.

## Orquestación en resumen

- GPT-6 Astra orquesta: divide la fase, asigna tareas, revisa y actualiza la bitácora.
- DeepSeek V4.1 Flash Free implementa las tareas de rutina.
- GPT-6 Sol entra solo cuando Astra lo pide o cuando DeepSeek falla dos veces seguidas.
- code-reviewer revisa cada PR. David aprueba cada merge.

Una tarea = una rama `feat/F<fase>-<número>-<descripción>` = un PR con CI en verde.

## Reglas de oro

Resumen. El detalle está en `docs/00-reglas-de-oro.md`:

- Cero emojis.
- Máximo 150 líneas por archivo.
- TypeScript estricto, sin `any`.
- Secretos fuera del cliente y del repositorio.
- RLS en todas las tablas; el navegador nunca usa la secret key.
- Toda entrada externa se valida con zod.
- Sin scraping de redes sociales ni de sitios que lo prohíban.
- Migraciones solo en `supabase/migrations`.
- Textos en español de Chile; iconos propios; colores solo desde tokens.
- Todo en español: commits (`tipo: descripción`), PRs, comentarios y documentación.

## Comandos (disponibles desde la fase 0)

- `npm run dev`: servidor local.
- `npm run lint`: ESLint y Prettier.
- `npm run typecheck`: tsc --noEmit.
- `npm test`: pruebas unitarias con Vitest.
- `npm run test:e2e`: pruebas con Playwright.
- `npm run bot`: ejecución manual del bot.

Si un comando no existe todavía, la tarea que lo crea va antes en la fase.

## Seguridad primero

La seguridad es prioridad máxima en todas las fases. Antes de cerrar cualquier tarea, revisa `docs/10-infraestructura-seguridad.md` y confirma en el PR, en una sección "Seguridad", que no hay:
- inyección SQL (solo consultas parametrizadas, nunca concatenación),
- XSS (nada de `dangerouslySetInnerHTML` ni HTML armado con datos),
- CSRF (acciones del servidor con verificación de origen),
- claves o secretos en código, logs o commits,
- puertas traseras o rutas de depuración,
- datos expuestos (RLS activo, columnas mínimas),
- ausencia de límites en acciones sensibles (fuerza bruta, DDoS),
- dependencias nuevas sin revisar (`npm audit`).

## Antes de cerrar una tarea

1. Lint, tipos y pruebas pasan localmente.
2. Ningún archivo supera 150 líneas.
3. No hay emojis en los archivos tocados.
4. El PR describe qué criterios se cumplieron y cuáles no se pudieron verificar.
5. La bitácora tiene una entrada si hubo una decisión.
