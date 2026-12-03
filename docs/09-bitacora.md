# Bitácora

Registro de decisiones y cambios importantes. Cada entrada tiene fecha, decisión y motivo. Las entradas nuevas van arriba.

## 2026-12-03

- **F0-02 ESLint y Prettier:** versiones exactas eslint 9.39.5, eslint-config-next 16.5.0, eslint-config-prettier 10.1.9 y prettier 3.10.1. Motivo: los plugins que trae eslint-config-next (import, jsx-a11y y react) declaran compatibilidad hasta ESLint 9; con ESLint 10 npm advertía incompatibilidades de dependencias.
- **Consulta a Sol:** DeepSeek acumuló fallos de instalación por la incompatibilidad de TypeScript 7 y continuó antes de escalar. Astra consultó a Sol al recibir el resultado, antes de validar. Sol confirmó la separación de compiladores e indicó usar eslint 9.39.5, expandir `eslint-config-next/typescript`, dejar las reglas propias después y Prettier al final.
- **Configuración plana:** `eslint.config.mjs` suma `core-web-vitals`, el preset `typescript` de Next (que aplica `typescript-eslint` recomendado), el bloque propio `grupo-running/tipos-estrictos` y `eslint-config-prettier/flat` al final. Motivo: reglas del proyecto después de las de Next y Prettier apaga las que chocan con el formato.
- **Reglas de tipos:** `@typescript-eslint/no-explicit-any` en error y `@typescript-eslint/ban-ts-comment` con descripción obligatoria. Motivo: regla de oro 3, sin `any` y con `@ts-ignore` explicado.
- **TypeScript para ESLint:** TypeScript 7.0.2 no trae la API del compilador y typescript-eslint 8.74.0 aborta al cargar con esa versión. Se aplicó la recomendación de Microsoft para la transición 6.0/7.0: `typescript` apunta a `@typescript/typescript6@6.0.2`, que expone la API 6.0 y el binario `tsc6`, y el compilador 7.0.2 se instala como `typescript7`. Ese nombre evita el peer opcional `@typescript/native` que typescript-eslint espera para la API 7.1 y que instalaba una copia extra de desarrollo. El paquete de compatibilidad trae además un `tsc` de 6.0.3, así que `typecheck` llama explícitamente a `./node_modules/typescript7/bin/tsc --noEmit`. Así el chequeo de tipos usa TypeScript 7.0.2, mientras `next build` resuelve la API y el compilador de TypeScript 6. Detalle en https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/. Revisar cuando typescript-eslint soporte la API 7.1.
- **Aviso de npm:** `npm install` y `npm ci` muestran `npm warn deprecated eslint@9.39.5: This version is no longer supported`. Motivo: ESLint 9 quedó fuera de soporte al salir la 10, pero los plugins de Next todavía no aceptan la 10. Se acepta el aviso hasta que eslint-config-next actualice sus peers.
- **Node mínimo:** `engines.node` queda en `^20.9.0 || >=21.1.0`, la intersección real de Next.js 16 (`>=20.9.0`) con ESLint 9 (`^18.18.0 || ^20.9.0 || >=21.1.0`). El README muestra el mismo rango. La CI de F0-05 debe usar una versión que cumpla ese rango.
- **Scripts:** `lint` es `eslint . && prettier --check .`, `format` es `prettier --write .` y `typecheck` es `next typegen` seguido del `tsc` de `typescript7` con `--noEmit`, según la decisión de F0-01 sobre `next-env.d.ts`.
- **Alcance de Prettier:** solo código y configuración. `.prettierignore` deja fuera `*.md` para no reformatear la documentación previa, además de `.next/`, `node_modules/`, `next-env.d.ts`, `package-lock.json`, `*.tsbuildinfo` y `opencode.json` (configuración de la herramienta, fuera del alcance de esta tarea).
- **tsconfig.json:** solo se reformateó; `strict` sigue activo y no se agregaron opciones nuevas.
- **Formato aplicado:** `npm run format` cambió líneas en `tsconfig.json` y en la firma de `src/app/layout.tsx`; `package.json`, `next.config.ts` y `src/app/page.tsx` quedaron iguales. Las pasadas siguientes no cambiaron archivos.
- **Verificación F0-02:** `npm ci` y `npm run format` completados por DeepSeek; Astra ejecutó `npm run lint`, `npm run typecheck` y `npm run build`, todos con salida 0 al primer intento. Pruebas y CI pendientes de F0-03 y F0-05. La tarea espera revisión y merge de David.
- **F0-01 base Next.js:** proyecto creado con Next.js 16.5.0, React 19.3.1, React DOM 19.3.1 y TypeScript 7.0.2, en versiones exactas. Motivo: base mínima que compila y sirve una página vacía sin adelantar tareas posteriores.
- **Dependencias de tipos:** @types/node 20.19.43, @types/react 19.3.3 y @types/react-dom 19.3.0. Motivo: tipos alineados con Node 20 LTS y con las versiones de runtime.
- **Node mínimo:** `engines.node` exige >=20.9.0 porque Next.js 16 lo requiere. No cambia la decisión de stack (Node 20 LTS).
- **.gitignore adelantado:** se creó antes de instalar para excluir `node_modules/`, `.next/`, `*.tsbuildinfo` y `.env*`, salvo `.env.example`. El resto de F0-06 sigue pendiente.
- **next.config.ts:** se agregó para desactivar `agentRules` y `experimental.agentUpgrade`. Motivo: `next dev` escribía bloques en inglés en `AGENTS.md` y modificaba las instrucciones del proyecto. Next.js funciona sin configuración, pero aquí es necesaria para conservar las reglas propias. Se retiraron de `AGENTS.md` los dos bloques generados, conservando el texto original.
- **next-env.d.ts:** se ignora en `.gitignore` y no se versiona; Next.js lo genera en `dev` y `build` con las referencias a `.next`. Motivo: evitar un archivo manual que Next sobrescribe. En F0-02, `typecheck` deberá ejecutar `next typegen` antes de `tsc --noEmit` para funcionar en un clon limpio.
- **Skill react-best-practices:** se registró su ruta en `08-agentes-y-skills.md` antes de usarlo, según la norma del documento. Se aplicó para dejar componentes de servidor por defecto y sin estado de cliente.

## 2026-12-02

- **Permisos de OpenCode (F0-00):** OpenCode tiene permisos totales sobre bash, edición, búsqueda web y carpetas externas, incluidos push, PR y merge. Decisión de David. Motivo: que OpenCode trabaje sin pedir permiso en cada paso. Se reemplazó la lista de comandos permitidos y prohibidos por `"bash": "allow"`, porque la regla `git push*` bloqueaba también las ramas `feat/*`.
- **Riesgo aceptado:** los comandos destructivos (borrar, instalar software, push a main) ya no tienen barrera en la configuración. David asume la responsabilidad de revisar lo que se fusione.
- **Repositorio:** https://github.com/DavNat13/Grupo-Running.
- **Stack:** Next.js con TypeScript estricto, Supabase, Tailwind, zod, Vitest, Playwright, bot en GitHub Actions y despliegue en Vercel. Motivo: persistencia real, seguridad del servidor y soporte de TypeScript. Ver [02-stack.md](02-stack.md).
- **Acceso:** solo nombre de usuario, sin contraseña. Motivo: decisión del grupo. Riesgo aceptado y documentado en [05-seguridad.md](05-seguridad.md).
- **Usuarios:** Jose31 (José), Felipe32 (Felipe), Angel30 (Ángel), Paula33 (Paula), David77 (David).
- **Persistencia:** los datos viven en Supabase, no en el navegador.
- **Acceso a datos:** el navegador no consulta Supabase; todo pasa por el servidor. Motivo: no abrir lectura anónima de tablas.
- **Sin realtime en el navegador:** las actualizaciones tras votar se hacen con revalidación. Se puede revisar más adelante.
- **Instagram:** sin scraping. Las carreras de Instagram se cargan a mano o pegando el texto de la publicación.
- **Bot:** solo fuentes permitidas por robots.txt; las carreras entran como pendientes.
- **Modelos:** GPT-6 Astra orquesta, GPT-6 Sol apoya por excepción, DeepSeek V4.1 Flash Free implementa las tareas de rutina.
- **Código anterior:** se eliminó el borrador en HTML y JavaScript plano. El proyecto arranca desde cero con el stack anterior.
- **Idioma:** todo en español, incluidos los commits con formato `tipo: descripción`. Motivo: pedido de David.
- **Pendiente de confirmar:** quién aprueba las carreras pendientes (cualquiera del grupo o una sola persona).
