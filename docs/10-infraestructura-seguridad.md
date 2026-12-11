# Infraestructura de seguridad

Este documento complementa `05-seguridad.md`. Ahí está el modelo de amenazas; aquí, la infraestructura que lo sostiene. La seguridad es un proceso: cada control tiene un responsable, una prueba y un estado.

## Principios

1. **Mínimo privilegio.** Cada componente tiene solo los permisos que necesita: el navegador, la clave publicable; el servidor, la clave secreta; el bot, solo escritura de pendientes.
2. **Defensa en capas.** Un fallo en una capa no debe exponer datos: RLS protege la base aunque la aplicación falle.
3. **Nada oculto ni implícito.** Sin puertas traseras, sin rutas de depuración en producción, sin credenciales en código.
4. **Proporcional al riesgo.** Son 5 personas y datos de bajo impacto. Se aplican controles estándar y verificables, no una infraestructura empresarial.

## Controles por amenaza

| Amenaza | Control | Dónde vive | Estado |
|---|---|---|---|
| Inyección SQL | Consultas solo con el constructor de Supabase (parametrizado). Prohibido concatenar entradas en SQL. Migraciones revisadas y sin datos de usuario | `src/server/`, `supabase/migrations/` | Pendiente F2 |
| Inyección de scripts (XSS) | React escapa por defecto. Prohibido `dangerouslySetInnerHTML`. Encabezado Content-Security-Policy | `src/app/`, `next.config.ts` | Pendiente F9 |
| Peticiones falsificadas (CSRF) | Acciones del servidor, cookie SameSite=Lax, verificación de origen | `src/server/sesion` | Pendiente F2 |
| Exposición de claves | Variables de entorno; `.env*` ignorado; `.env.example` sin valores; escaneo de secretos en CI | `.gitignore`, CI | Parcial: CI y `.gitignore` listos; escaneo pendiente |
| Puerta trasera | Revisión obligatoria de PR; sin rutas de depuración; sin cuentas de servicio fuera de Supabase y GitHub | Proceso y `05-seguridad.md` | Vigente |
| Datos expuestos | RLS en todas las tablas; sin políticas anónimas; la clave secreta solo en el servidor | `supabase/migrations/` | Migraciones listas; prueba pendiente de URL |
| Fuerza bruta de acceso | Límite de intentos por IP y ventana de tiempo | Acción de entrada | Pendiente F2 |
| Denegación de servicio (DDoS) | Protección de Vercel en la capa de red; límites de velocidad en acciones sensibles | Vercel, `src/server/` | Pendiente F10 |
| Cadena de suministro | Lockfile, `npm audit` en CI, Dependabot, versiones exactas | CI, `package.json` | Parcial: audit en CI |
| Cifrado en tránsito | HTTPS obligatorio en Vercel y Supabase | Plataformas | Vigente por defecto |
| Cifrado en reposo | Supabase cifra la base en disco | Plataforma | Vigente por defecto |
| Sesión falsificada | Cookie firmada con jose, httpOnly, Secure, vence en 30 días | `src/server/sesion` | Pendiente F2 |
| Bot que causa daño | Lista de dominios permitidos, robots.txt, una petición por segundo, sin credenciales | `bot/` | Pendiente F8 |
| Texto de IA malicioso | La salida se valida con zod y nunca se ejecuta; no se envían datos personales | `src/server/` (F7) | Pendiente F7 |

## Capas de defensa

- **Red y plataforma:** HTTPS en Vercel y Supabase. Protección contra ataques de volumen en Vercel. Acceso a Supabase solo por su API.
- **Aplicación:** validación de cada entrada con zod, encabezados de seguridad, cookies seguras, límite de intentos y mensajes de error genéricos.
- **Datos:** RLS, claves separadas por rol, columnas mínimas en cada consulta y ningún dato personal fuera del grupo.
- **Proceso:** PR obligatorio, CI en verde, revisión antes del merge y bitácora de cada decisión.

## Secretos

- Clave publicable: en `.env.local` y en las variables de Vercel. Puede estar en el navegador.
- Clave secreta: solo en `.env.local` del computador de David, en las variables de Vercel del lado del servidor y en los secretos de GitHub para el bot. Nunca en el navegador ni en el repositorio.
- Clave de firma de sesión: variable de entorno separada, generada con al menos 32 bytes aleatorios.
- Rotación: si una clave aparece en un chat, un commit, un log o una captura, se rota de inmediato en Supabase y se actualiza en todos los lugares donde esté.
- Escaneo: se agrega un escaneo de secretos en CI (gitleaks) en F9, y en GitHub se activa la protección de push para secretos.

## Auditoría y respuesta

- `votos.actualizado_en` y `bot_ejecuciones` dejan rastro de cambios y de cada ejecución del bot.
- Los errores se registran en el servidor sin cookies, claves ni datos personales.
- Ante un incidente: 1) rotar claves, 2) revocar sesiones (cambiar la clave de firma), 3) revisar `votos` y `carreras` por cambios no esperados, 4) anotar el hecho y la causa en la bitácora.

## Lo que requiere acción de David

1. **Protección de la rama main** en GitHub: exigir PR, CI en verde y aprobación antes del merge.
2. **Escaneo de secretos y protección de push** en la configuración de seguridad del repositorio (gratis en repositorios públicos).
3. **Dependabot** activado para actualizaciones de dependencias.
4. **Respaldos de Supabase:** el plan gratis no incluye respaldos automáticos. Evaluar un plan con respaldos o una exportación periódica.
5. **Prueba de penetración** antes de publicar a todo el grupo, o una revisión externa si la página crece.

## Límites honestos

- El acceso solo con nombre de usuario sigue siendo el punto más débil. Cualquiera que conozca un nombre puede votar como esa persona. Si el grupo lo considera necesario, la siguiente mejora es un PIN por persona.
- Ningún sistema es invulnerable. Estos controles reducen el riesgo a un nivel razonable para un grupo pequeño; no lo eliminan.
