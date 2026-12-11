# Fases

Cada fase tiene un objetivo, tareas, agentes y skills, y un criterio de cierre. Una fase no empieza hasta que la anterior está cerrada. Las tareas de una fase pueden ir en paralelo solo si tocan archivos distintos.

Convención de tareas: `F<fase>-<número>`, por ejemplo `F2-03`.

## Regla transversal: seguridad en cada fase

Cada fase termina con una revisión de seguridad según `docs/10-infraestructura-seguridad.md`: inyección SQL, XSS, CSRF, exposición de claves, puertas traseras, datos expuestos, límites de intentos, DDoS y dependencias. El resultado queda en el PR de cierre de la fase y en la bitácora. Ninguna fase se cierra con un riesgo abierto sin registrar la aceptación de David.

## Fase 0: Base del repositorio

Objetivo: proyecto que compila, se prueba y se valida en CI antes de escribir funciones.

- F0-01 Crear proyecto Next.js con TypeScript estricto y App Router.
- F0-02 Configurar ESLint, Prettier y tsc --noEmit.
- F0-03 Configurar Vitest y Playwright con una prueba de humo.
- F0-04 Configurar Tailwind y `src/styles/tokens.css`.
- F0-05 Crear CI en GitHub Actions: instalación, lint, tipos, pruebas y npm audit.
- F0-06 Crear `.env.example`, `.gitignore` y plantillas de PR e issue.

Agentes: backend-architect (estructura), devops-automator (CI), code-reviewer (revisión).
Cierre: CI en verde en la rama principal. `npm run dev` muestra una página vacía sin errores.

## Fase 1: Base de datos

Objetivo: esquema, datos iniciales y seguridad por RLS.

- F1-01 Migración inicial con las tablas de `03-arquitectura.md`.
- F1-02 Activar RLS en todas las tablas, sin políticas anónimas.
- F1-03 Semilla con las 5 personas.
- F1-04 Migración de `bot_ejecuciones`.
- F1-05 Prueba: la clave pública no puede leer ni escribir ninguna tabla.

Agentes: backend-architect, database-optimizer, api-tester.
Cierre: migraciones aplicables desde cero; la prueba de F1-05 pasa.

## Fase 2: Acceso

Objetivo: entrar con nombre de usuario y mantener la sesión.

- F2-01 Esquemas zod para el nombre de usuario.
- F2-02 Acción de entrada: valida contra `personas`, crea cookie firmada.
- F2-03 Función de lectura de sesión y middleware que protege las rutas.
- F2-04 Cerrar sesión.
- F2-05 Límite de intentos por IP.
- F2-06 Pantalla /login con estados de error.

Agentes: auth-integration-engineer (si está disponible), backend-architect, frontend-developer.
Cierre: los 5 usuarios entran; un nombre inválido se rechaza; la sesión sobrevive a recargar; el límite de intentos responde.

## Fase 3: Sistema visual

Objetivo: tokens, componentes base e iconos propios.

- F3-01 Tokens de color, espacio, radio y sombra en modo claro y oscuro.
- F3-02 Componentes ui: botón, etiqueta, campo, estado vacío, esqueleto.
- F3-03 Iconos propios en `src/components/icons/`.
- F3-04 Cabecera, navegación y contenedor responsive.
- F3-05 Revisión en 360 px y escritorio.

Agentes: ui-designer (si está disponible), frontend-developer, accessibility-tester.
Cierre: componentes documentados en una página de muestra; sin valores sueltos de color; contraste AA verificado.

## Fase 4: Calendario, lista y detalle (lectura)

Objetivo: ver carreras aprobadas.

- F4-01 Función de dominio que arma la rejilla del mes.
- F4-02 Componente de calendario con días marcados.
- F4-03 Lista del mes y filtro por día.
- F4-04 Tarjeta de carrera según `04-ui-ux.md`.
- F4-05 Pantalla de detalle con todos los datos.
- F4-06 Estados de carga, vacío y error.

Agentes: frontend-developer, database-optimizer, code-reviewer.
Cierre: las carreras de prueba se ven completas; pruebas unitarias del calendario pasan; sin errores en consola.

## Fase 5: Votación

Objetivo: votar y ver la asistencia de los 5.

- F5-01 Regla de dominio: un voto por persona y carrera.
- F5-02 Acción de votar con validación y sesión.
- F5-03 Botones de voto en tarjeta y detalle, con estados.
- F5-04 Avatares de asistencia.
- F5-05 Revalidación de la página tras votar.
- F5-06 Pruebas e2e: dos sesiones votan y ven el mismo resultado.

Agentes: backend-architect, frontend-developer, api-tester.
Cierre: la prueba e2e de dos sesiones pasa en 360 px y escritorio.

## Fase 6: Carga manual y pendientes

Objetivo: agregar carreras y aprobarlas.

- F6-01 Formulario de carga con zod.
- F6-02 Guardado como pendiente con origen manual.
- F6-03 Pantalla de pendientes: aprobar, editar y rechazar.
- F6-04 Regla: rechazada no vuelve con la misma huella.
- F6-05 Pruebas de flujo completo.

Agentes: frontend-developer, backend-architect, code-reviewer.
Cierre: una carrera cargada a mano pasa por pendiente, se aprueba y aparece en el calendario.

## Fase 7: Texto pegado con IA

Objetivo: cargar carreras desde el texto de un post sin entrar a Instagram.

- F7-01 Cliente de la API de DeepSeek con timeout y manejo de errores.
- F7-02 Prompt que pide JSON con el esquema de carrera y nada más.
- F7-03 Validación zod de la respuesta; si falla, formulario vacío con el texto.
- F7-04 Pantalla de revisión antes de guardar.
- F7-05 Prueba con textos de ejemplo que no tengan datos personales.

Agentes: ai-engineer, backend-architect, api-tester. Sol revisa el prompt si Astra lo pide.
Cierre: 10 textos de prueba se convierten en propuestas válidas o en error claro, sin guardado automático.

## Fase 8: Bot de búsqueda

Objetivo: buscar carreras cada día y dejarlas pendientes.

- F8-01 Interfaz de fuente y guardado de pendientes con huella.
- F8-02 Primera fuente: corre.cl.
- F8-03 Fuentes cronoschile.cl, running.life, chocale.cl y ahotu.com, una por tarea.
- F8-04 Respeto de robots.txt, pausa entre peticiones y user agent.
- F8-05 Ejecución diaria en GitHub Actions con secretos.
- F8-06 Registro en bot_ejecuciones y alerta si una fuente falla dos días seguidos.

Agentes: data-engineer, devops-automator, api-tester.
Cierre: una ejecución manual deja pendientes sin duplicados y no publica nada en el calendario.

## Fase 9: Seguridad y calidad final

Objetivo: cerrar los controles de `05-seguridad.md`.

- F9-01 Encabezados HTTP y Content-Security-Policy.
- F9-02 Revisión de RLS y de la clave de servicio en el bundle.
- F9-03 npm audit limpio.
- F9-04 Pruebas e2e completas y revisión de accesibilidad.
- F9-05 Revisión de reglas de oro en todo el código.

Agentes: security-auditor, accessibility-tester, code-reviewer, api-tester.
Cierre: lista de seguridad completa; ninguna regla de oro incumplida.

## Fase 10: Despliegue y uso

Objetivo: página en línea y compartida.

- F10-01 Desplegar en Vercel con variables de entorno.
- F10-02 Configurar Supabase de producción con migraciones.
- F10-03 Prueba en producción con los 5 usuarios.
- F10-04 Documentar cómo cargar carreras y cómo aprobar pendientes.
- F10-05 Compartir el link en el grupo.

Agentes: devops-automator, deployment-engineer.
Cierre: los 5 entran desde su celular y votan.
