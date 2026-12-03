## Tarea

<!-- Indicar el identificador F<fase>-<número> y enlazar la tarea asociada. -->

## Cambios

<!-- Resumir los cambios y su alcance. -->

## Pruebas ejecutadas

<!-- Indicar comandos, resultados y verificaciones no ejecutadas con su motivo. -->

## Criterios cumplidos

<!-- Enumerar los criterios respaldados por evidencia. -->

## Criterios pendientes

<!-- Indicar lo pendiente o no verificado y su motivo; escribir "Ninguno" si corresponde. -->

## Revisión de reglas de oro

- [ ] Archivos de hasta 150 líneas, sin emojis y textos en español.
- [ ] TypeScript estricto, sin `any` y entradas externas validadas con zod, si corresponde.
- [ ] Sin secretos ni valores reales en `.env.example`; secret key fuera del cliente.
- [ ] RLS en todas las tablas y migraciones solo en `supabase/migrations`, si corresponde.
- [ ] Sin scraping prohibido; iconos propios y estilos desde tokens, si corresponde.
- [ ] Lint, tipos y pruebas locales pasan; las limitaciones están declaradas arriba.
- [ ] Decisiones importantes registradas en la bitácora.
- [ ] Una tarea por rama y PR; revisión de code-reviewer y CI en verde antes del merge aprobado por David.
