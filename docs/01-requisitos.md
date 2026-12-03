# Requisitos

## Objetivo

Que el grupo de 5 amigos de Puerto Montt vea en un solo lugar las carreras de la ciudad y alrededores, y decida y comunique a cuáles va a asistir, sin depender de mensajes sueltos en WhatsApp.

## Personas

| Usuario de acceso | Nombre que se muestra |
|---|---|
| Jose31 | José |
| Felipe32 | Felipe |
| Angel30 | Ángel |
| Paula33 | Paula |
| David77 | David |

El acceso es solo con nombre de usuario, sin contraseña. Ver el riesgo en [05-seguridad.md](05-seguridad.md).

## Funcionalidades

### MVP (primera versión usable)

| ID | Funcionalidad | Descripción |
|---|---|---|
| F1 | Acceso | Entrar con nombre de usuario. La sesión queda guardada y se puede cerrar. |
| F2 | Calendario mensual | Vista por mes con las carreras aprobadas. Navegación entre meses. |
| F3 | Lista de carreras | Lista del mes o de un día seleccionado en el calendario. |
| F4 | Detalle de carrera | Todos los datos: nombre, edición, distancias, fecha, hora, lugar, costo, monto, fuente, link de inscripción, notas y asistencia de los 5. |
| F5 | Votar | Voy, No voy o Tal vez, desde la tarjeta o el detalle. Se puede cambiar o quitar el voto. |
| F6 | Carga manual | Formulario para agregar una carrera. Queda pendiente hasta aprobarla. |
| F7 | Pendientes | Lista de carreras por aprobar, con aprobar, editar y rechazar. |
| F8 | Filtros | Por gratis o paga y por distancia. |

### Segunda etapa

| ID | Funcionalidad | Descripción |
|---|---|---|
| F9 | Pegar texto de publicación | El usuario pega el texto de un post de Instagram. Un modelo propone nombre, fecha, lugar, costo y distancias. Una persona revisa y guarda como pendiente. |
| F10 | Bot de búsqueda | Revisa webs de carreras una vez al día y deja pendientes con su fuente. |
| F11 | Exportar calendario | Descargar un archivo .ics para agregar las carreras aprobadas al calendario del celular. |
| F12 | Compartir | Copiar un resumen de asistencia para pegarlo en WhatsApp. |

## Reglas de negocio

- Solo las carreras **aprobadas** aparecen en el calendario y en la lista general.
- Las carreras **pendientes** se ven únicamente en la vista de pendientes.
- Cada persona tiene **un voto por carrera**. Votar de nuevo reemplaza el anterior.
- Cualquiera de las 5 personas puede aprobar, editar o rechazar pendientes (decisión por confirmar).
- Una carrera rechazada no vuelve a aparecer del bot con los mismos datos.
- Una carrera del bot nunca se publica sin aprobación.
- Si una carrera no tiene hora, se muestra "Hora por confirmar". Si no tiene monto, "Por confirmar".

## Fuera de alcance por ahora

- Contraseñas, recuperación de acceso o registro de usuarios nuevos.
- Notificaciones push o por WhatsApp.
- Pagos o inscripciones dentro de la app.
- Publicar en redes sociales.

## Criterios de aceptación generales

- Los 5 usuarios pueden entrar desde celular y computador.
- Un voto hecho desde un equipo aparece en los demás al recargar la página.
- Ninguna carrera del bot aparece en el calendario sin aprobación.
- La página es usable en 360 px sin scroll horizontal y sin errores en consola.
