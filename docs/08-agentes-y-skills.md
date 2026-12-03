# Agentes y skills

Rutas de referencia en la máquina de David:

- Agentes: `C:\Users\David\.config\opencode\agents`
- Skills de metodologías: `C:\Users\David\.config\opencode\skills\metodologias`

Regla: antes de usar un agente o un skill, leer su archivo completo. Si un nombre de esta lista no existe, se anota en la bitácora y se usa el agente o skill más cercano, indicándolo en el PR.

## Agentes por función

| Agente | Usar para | Fases |
|---|---|---|
| agents-orchestrator | Dividir una fase en tareas y coordinar agentes | Todas (Astra lo usa como guía) |
| backend-architect | Esquema, RLS, acciones del servidor, sesión | 0, 1, 2, 5, 6 |
| database-optimizer | Revisar consultas y índices | 1, 4 |
| frontend-developer | Páginas, componentes, estados | 2, 3, 4, 5, 6 |
| api-tester | Pruebas de acciones y flujos | 1, 5, 6, 7, 8 |
| code-reviewer | Revisión de cada PR contra las reglas de oro | Todas |
| devops-automator | CI, GitHub Actions, despliegue | 0, 8, 10 |
| accessibility-tester | Contraste, foco, lectura con lector de pantalla | 3, 9 |
| security-auditor | Revisión de controles de seguridad | 9 |
| ai-engineer | Prompt y validación del texto pegado | 7 |
| data-engineer | Bot, fuentes y guardado de pendientes | 8 |
| deployment-engineer | Despliegue y variables de entorno | 10 |

Si un agente de esta lista no aparece en la carpeta, se busca uno parecido con la búsqueda por nombre antes de decidir.

## Skills de metodologías por uso

| Skill | Qué exige | Usar al |
|---|---|---|
| separation-of-concerns | Cada módulo hace una sola cosa | Crear o dividir archivos |
| functional-core-imperative-shell | Reglas puras en el centro, efectos en los bordes | Escribir domain y server |
| explicit-side-effects | Escrituras en un solo lugar y a la vista | Acciones del servidor, bot |
| explicit-data-flow | Los datos entran y salen por parámetros y retornos | Toda función nueva |
| explicit-control-flow | Flujo claro, sin condiciones escondidas | Validaciones y acciones |
| error-handling | Errores tratados donde ocurren y con mensaje útil | Acciones, bot, IA |
| early-return-pattern | Salir temprano ante errores o casos vacíos | Todas las funciones |
| function-file-size-limits | Funciones y archivos chicos | Revisión de cada PR |
| domain-specific-naming | Nombres del dominio en español | Todo el código |
| principle-of-least-astonishment | Nada sorprende al leer el código | Revisión |
| command-query-separation | Una función consulta o modifica, no ambas | Acciones y consultas |
| library-first-approach | Usar librerías maduras antes de escribir propio | Fechas, validación, calendario |
| call-site-honesty | Llamadas que muestran lo que hacen | Revisión |
| root-cause-tracing | Buscar la causa antes de tocar código | Fallos repetidos (Sol) |
| clean-architecture-ddd | Capas y dependencias hacia el dominio | Estructura de carpetas |
| plan-do-check-act | Ciclo corto: planificar, hacer, verificar, ajustar | Cada tarea |
| kaizen | Mejoras pequeñas y continuas | Cierre de fase |

## Skills de otras fuentes

Si se usan skills de frontend o de diseño instalados en otra herramienta, se listan aquí con su ruta antes de usarlos, y se aplican las reglas de `00-reglas-de-oro.md` por encima de ellos.

| Skill | Ruta | Uso |
|---|---|---|
| react-best-practices | `C:\Users\David\.claude\skills\react-best-practices` | Buenas prácticas de React y Next.js: componentes de servidor, rendimiento y tamaño del paquete. Se usa en tareas de interfaz de las fases 0 y 2 a 6. |

## Qué no se delega

- Decisiones de producto (qué funciona, qué se cobra, quién aprueba). Son de David.
- Merges a la rama principal. Los aprueba David.
- Cambios en producción de Supabase o Vercel. Los hace David o se hacen con su aprobación explícita.
- Cuentas nuevas o claves. Las crea David.
