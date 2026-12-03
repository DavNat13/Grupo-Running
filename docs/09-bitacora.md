# Bitácora

Registro de decisiones y cambios importantes. Cada entrada tiene fecha, decisión y motivo. Las entradas nuevas van arriba.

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
