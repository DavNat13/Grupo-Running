# Reglas de oro

Estas reglas aplican a todo: código, interfaz, documentación, mensajes de commit y respuestas de agentes. Si una tarea choca con una regla, se detiene y se consulta.

## Estilo y calidad

1. **Cero emojis** en código, interfaz, documentación, commits, logs y textos generados.
2. **Máximo 150 líneas por archivo.** Si se pasa, dividir por responsabilidad y nombrar cada parte según lo que hace.
3. **TypeScript estricto.** Prohibido `any`. Prohibido `@ts-ignore` sin una línea que explique el motivo.
4. **Funciones pequeñas y de una sola tarea.** Preferir retornos tempranos a anidar condiciones.
5. **Nombres del dominio en español**: carrera, voto, pendiente, persona, sesión.
6. **Librerías antes que código propio** para lo que ya resuelve una librería madura (fechas, validación, calendario).

## Seguridad (prioridad máxima)

La seguridad se revisa en cada tarea y en cada fase, antes de cerrarla, según `docs/10-infraestructura-seguridad.md`. Una tarea que introduce un riesgo no se cierra hasta corregirlo o registrar su aceptación explícita por David en la bitácora.

0. **Revisión de seguridad obligatoria en cada PR**: inyección SQL, XSS, CSRF, exposición de claves, puertas traseras, datos expuestos, fuerza bruta, DDoS y cadena de suministro. El PR incluye una sección "Seguridad" con el resultado.

7. **Ningún secreto en el cliente ni en el repositorio.** Claves solo en variables de entorno y en GitHub Secrets. El archivo `.env.example` no lleva valores reales.
8. **RLS activado en todas las tablas**, sin políticas para el rol anónimo. El navegador nunca usa la clave de servicio.
9. **Toda entrada externa se valida con zod** antes de usarse: formularios, texto pegado, páginas del bot y respuestas de modelos de IA.
10. **Todo texto mostrado es texto.** Prohibido `dangerouslySetInnerHTML` y HTML armado a mano con datos.
11. **No hacer scraping de redes sociales** (Instagram, Facebook, TikTok). Tampoco de sitios que lo prohíban en robots.txt o en sus términos.
12. **Sin datos personales en peticiones a terceros.** El bot y los modelos de IA reciben solo texto público de carreras.

## Proceso

13. **Un cambio = una tarea = una rama = un PR** con CI en verde antes de pedir revisión.
14. **Cambios de base de datos solo como migraciones** en `supabase/migrations`. Nada manual sobre la base.
15. **Lo que no se pudo verificar se reporta como no verificado.** Nunca se declara "hecho" sin evidencia.
16. **Cada decisión importante se anota** en [docs/09-bitacora.md](docs/09-bitacora.md).

## Diseño

17. **Textos en español de Chile.** Fechas en formato largo ("sábado 14 de febrero de 2027") y montos con punto de miles ("$15.000").
18. **Iconos propios** en `src/components/icons`. Prohibido usar librerías de iconos.
19. **Colores, espacios, radios y sombras solo desde tokens.** Prohibidos valores sueltos en componentes.
20. **Mobile primero.** Todo debe funcionar en 360 px sin scroll horizontal.

## Idioma

21. **Todo en español.** Commits, títulos y cuerpos de PR, nombres de ramas descriptivos, comentarios de código, mensajes de error visibles, documentación y bitácora. Los identificadores de código (funciones, variables, archivos) también en español cuando describen el dominio.
22. **Commits en español**, en imperativo y de una sola idea, con el formato `tipo: descripción` (por ejemplo, `feat: agrega votación por carrera`). Los tipos (feat, fix, docs, refactor, test, chore) son los únicos términos en inglés permitidos.
