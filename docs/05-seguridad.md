# Seguridad

## Modelo de amenazas

El grupo es de 5 personas y los datos son de bajo impacto (carreras y votos). Aun así, la base es pública en internet, así que se aplican controles estándar.

| Amenaza | Riesgo | Control | Estado |
|---|---|---|---|
| Alguien entra como otra persona conociendo su nombre de usuario | Alto para el voto, bajo para el resto | Aceptado por decisión del grupo. Se registra cada cambio de voto con fecha. Opción futura: PIN o contraseña | Aceptado |
| Lectura o escritura directa a la base desde el navegador | Alto | RLS en todas las tablas, sin políticas anónimas, clave de servicio solo en el servidor | Control obligatorio |
| Fuga de la clave de servicio | Alto | Variables de entorno, GitHub Secrets, nunca en el cliente ni en el repositorio, rotación si se expone | Control obligatorio |
| Inyección de HTML o scripts (XSS) | Medio | React escapa por defecto. Prohibido dangerouslySetInnerHTML. Texto pegado tratado como texto | Control obligatorio |
| Datos inválidos desde formularios, bot o IA | Medio | Validación con zod en cada entrada | Control obligatorio |
| Peticiones falsificadas desde otro sitio (CSRF) | Medio | Acciones del servidor, cookie SameSite=Lax, verificación de origen | Control obligatorio |
| Adivinar nombres de usuario por fuerza bruta | Bajo | Límite de intentos de acceso por IP y ventana de tiempo | Control recomendado |
| Dependencias con vulnerabilidades | Medio | npm audit en CI, Dependabot en GitHub | Control obligatorio |
| Bot que sobrecarga o viola sitios | Medio | robots.txt, una petición por segundo, user agent identificable, sin login | Control obligatorio |
| Envío de datos personales a terceros (IA, sitios) | Medio | Solo texto público de carreras; sin nombres de personas ni cookies | Control obligatorio |

## Controles de aplicación

- Cookies de sesión: httpOnly, Secure en producción, SameSite=Lax, vencen en 30 días.
- Encabezados HTTP en next.config: Content-Security-Policy restrictiva (solo orígenes propios y de Supabase), X-Content-Type-Options: nosniff, Referrer-Policy: strict-origin-when-cross-origin, frame-ancestors 'none'.
- Links de inscripción aceptados solo con http o https.
- Mensajes de error genéricos hacia el usuario. Los detalles van al registro del servidor, sin cookies ni claves.
- Ninguna acción modifica datos sin revisar primero la sesión.

## Secretos y configuración

- `.env.local` nunca se sube al repositorio (está en .gitignore).
- `.env.example` documenta los nombres de las variables sin valores.
- Variables necesarias: URL de Supabase, clave pública (anon), clave de servicio, secreto de firma de sesión, clave de la API de IA.
- GitHub Actions usa secretos del repositorio para el bot.
- Si una clave aparece en un commit, se rota de inmediato, aunque el commit se borre.

## Datos personales

- Se guardan solo usuario y nombre de cada persona, más lo que cada una vota.
- No se guardan correos, teléfonos ni ubicación de las personas.
- Las carreras pueden tener datos de organizadores públicos (nombre de evento, lugar). No se guardan datos de particulares.

## Bot y fuentes externas

- Solo se consultan sitios que permiten el acceso en robots.txt y cuyos términos no lo prohíben.
- No se usa ningún sitio que requiera iniciar sesión.
- Instagram, Facebook y TikTok quedan fuera. Las carreras de esas redes se cargan a mano o pegando el texto.
- Si un sitio responde con bloqueo o cambia de condiciones, se excluye y se anota en la bitácora.

## Revisión de seguridad antes de publicar

1. Lista de controles de este documento marcada en el PR de la fase 9.
2. npm audit sin vulnerabilidades altas o críticas.
3. Prueba manual: intentar leer la tabla desde el navegador con la clave pública y recibir rechazo.
4. Revisar que el bundle del navegador no contenga la clave de servicio.
5. Probar el límite de intentos de acceso.
