# Stack

Elegido por tres motivos: persistencia real, seguridad del lado del servidor y soporte fuerte de TypeScript, que ayuda a detectar errores que un modelo de IA puede cometer. Las versiones exactas se fijan al instalar, usando la última estable de cada una.

## Tecnologías

| Capa | Tecnología | Uso | Motivo |
|---|---|---|---|
| Aplicación | Next.js (App Router) + React | Páginas, lectura de datos en servidor, acciones de formulario | Separa lo que corre en el servidor de lo que corre en el navegador |
| Lenguaje | TypeScript estricto | Todo el código | Errores detectados antes de ejecutar |
| Estilos | Tailwind CSS + variables CSS | Layout y componentes | Rápido, consistente y fácil de limitar a tokens |
| Validación | zod | Formularios, texto pegado, bot, respuestas de IA | Una sola fuente de verdad para la forma de los datos |
| Fechas | date-fns con locale es-CL | Formato y cálculo de fechas | Liviana y sin zona horaria confusa |
| Base de datos | Supabase (Postgres) | Personas, carreras, votos, ejecuciones del bot | Persistencia real, migraciones y RLS |
| Acceso a datos | @supabase/supabase-js (solo en servidor) | Lectura y escritura | El navegador no toca la base directamente |
| Sesión | Cookie httpOnly firmada con jose | Mantener la sesión del usuario | No requiere Supabase Auth ni contraseñas |
| Bot | Script TypeScript con tsx y cheerio | Leer webs de carreras | Mismo lenguaje que el resto del proyecto |
| Automatización | GitHub Actions (cron diario) | Ejecutar el bot | Gratis para este uso |
| IA para texto pegado | DeepSeek V4.1 Flash Free, orquestado por GPT-6 Astra | Extraer datos de un post | Costo cero para tareas simples; verificar la API disponible |
| Pruebas unitarias | Vitest | Reglas de negocio y funciones puras | Rápido y compatible con TypeScript |
| Pruebas end-to-end | Playwright | Flujos completos en 360 px y escritorio | Prueba la página real en navegador |
| Calidad | ESLint, Prettier, tsc --noEmit | Estilo y tipos | Se ejecuta en cada PR |
| Integración continua | GitHub Actions (CI) | Lint, tipos, pruebas, auditoría de dependencias | Bloquea cambios que rompen algo |
| Despliegue | Vercel (plan gratis) | Publicar la página | Integración directa con Next.js |
| Gestor de paquetes | npm | Dependencias | Sin configuración extra |
| Entorno | Node.js 20 LTS | Ejecución local y en CI | Versión con soporte largo |

## Lo que no usamos

- **Supabase Auth**: el acceso es por nombre de usuario propio. Usarlo obligaría a crear cuentas de correo o contraseñas.
- **Librerías de iconos**: los iconos son propios para mantener el diseño y evitar dependencias.
- **Frameworks de componentes completos** (por ejemplo, Material UI): demasiado peso para una página pequeña. Se construyen componentes propios sobre Tailwind.
- **Realtime de Supabase en el navegador**: requeriría dar acceso anónimo a las tablas. Se descartó por seguridad; ver [03-arquitectura.md](03-arquitectura.md).

## Dependencias por crear en la fase 0

- Runtime: next, react, react-dom, @supabase/supabase-js, zod, date-fns, jose.
- Bot: tsx, cheerio.
- Desarrollo: typescript, eslint, prettier, vitest, @playwright/test, tailwindcss.
