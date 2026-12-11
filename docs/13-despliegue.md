# Despliegue

La aplicación se publica en Vercel desde la rama `main`. Las migraciones de la base se aplican con el flujo de `11-migraciones.md`. El bot corre cada día en GitHub Actions (`12-bot-busqueda.md`).

## Qué hace falta antes de publicar

1. Migraciones 0001 a 0006 aplicadas en Supabase. La 0006 espera tu aprobación en GitHub Actions → entorno `produccion`.
2. Secretos del bot en GitHub: `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SECRET_KEY` y `DEEPSEEK_API_KEY` (opcional, sin ella el bot no lee páginas).
3. Una cuenta de Vercel (la creas tú) y el repositorio conectado.

## Variables de entorno en Vercel

En **Project → Settings → Environment Variables**, para el entorno Production:

| Nombre | Valor | Visible para el navegador |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | URL del proyecto de Supabase | Sí (es pública) |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Publishable key | Sí (es pública) |
| `SUPABASE_SECRET_KEY` | Secret key de Supabase | **No** (solo servidor) |
| `SESSION_SECRET` | Texto aleatorio de 32 caracteres o más | **No** (solo servidor) |
| `DEEPSEEK_API_KEY` | Clave de la API (opcional) | **No** |

Usa un `SESSION_SECRET` distinto al de tu computador. Para generarlo: `node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"`.

Marca `SUPABASE_SECRET_KEY`, `SESSION_SECRET` y `DEEPSEEK_API_KEY` como **sensitive** en Vercel, para que no se puedan leer después de guardarlas.

## Pasos

1. En Vercel, **Add New → Project** y elige el repositorio `DavNat13/Grupo-Running`.
2. Framework: Next.js (se detecta solo). Build command: `npm run build`.
3. Carga las variables de la tabla y pulsa **Deploy**.
4. Abre la URL que te dé Vercel y entra con tu nombre de usuario. Comprueba que el calendario carga.
5. Opcional: un dominio propio en **Settings → Domains**.

## Después de publicar

- Supabase pausa los proyectos gratis tras un tiempo sin uso. El bot diario hace consultas cada día, así que el proyecto se mantiene activo mientras el bot corra.
- Comparte la URL con el grupo. Cada persona entra con su nombre de usuario; la sesión queda guardada en su navegador.
- Revisa la pantalla **Pendientes** después de cada ejecución del bot y aprueba o rechaza lo que encontró.

## Revisión final de despliegue

- [ ] Las 5 personas entran desde su celular.
- [ ] Un voto aparece en los demás equipos al recargar.
- [ ] Una carrera cargada a mano queda en Pendientes y se aprueba.
- [ ] Los encabezados de seguridad llegan en la respuesta (`/login`).
- [ ] El bot corre sin errores en la pestaña Actions.
- [ ] Ninguna clave aparece en el código ni en los registros.

## Límites conocidos

- El límite de intentos de acceso vive en memoria. En Vercel, con varias instancias, no es compartido. Se corrige guardando los intentos en la base en una fase posterior.
- El acceso solo con nombre de usuario sigue siendo el punto más débil (ver `05-seguridad.md`).
