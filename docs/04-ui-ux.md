# UI y UX

## Principios

1. **Mobile primero.** La mayoría la usará desde el celular, desde el chat del grupo. Se diseña en 360 px y se amplía.
2. **Lo importante primero.** En la pantalla de inicio: el mes, las próximas carreras y el voto propio.
3. **Un voto en un toque.** Votar no requiere abrir nada más.
4. **Estado siempre visible.** Quién va, quién no y quién no ha votado, sin tener que abrir el detalle.
5. **Color nunca es el único canal.** Cada estado usa color, icono y texto.
6. **Calma visual.** Pocos colores, mucho aire, jerarquía clara.

## Estructura de pantallas

| Ruta | Contenido |
|---|---|
| /login | Campo de nombre de usuario y botón Entrar |
| / | Calendario del mes, lista de carreras del mes o del día elegido |
| /carreras/[id] | Detalle completo y votación |
| /pendientes | Carreras por aprobar, con aprobar, editar y rechazar |
| /nueva | Carga manual y pegado de texto de publicación |

Navegación: cabecera con el nombre de la sesión y cerrar sesión. Pestañas Calendario y Pendientes.

## Tarjeta de carrera

Anatomía, de arriba abajo:

1. Bloque de fecha a la izquierda: día grande y mes abreviado. En mobile, columna de 60 px.
2. Nombre de la carrera (hasta dos líneas) y etiqueta con distancias.
3. Etiqueta "Pendiente" si corresponde.
4. Tres datos con icono: lugar, hora, costo.
5. Pie: avatares de los 5 (color según voto) y botones Voy, No voy, Tal vez.
6. Acción secundaria: "Ver detalle".

Reglas: sombra suave, borde de 1 px, radio grande, espacio interno de 16 px (12 px en mobile).

## Estados de voto

| Voto | Color | Icono | Texto |
|---|---|---|---|
| Voy | verde | check | Voy |
| No voy | rojo | close | No voy |
| Tal vez | ámbar | help | Tal vez |
| Sin votar | gris | ninguno | Sin votar |

## Iconos propios

Un solo estilo: trazo de 1.8, esquinas redondeadas, grilla de 24. Lista inicial: running (logo), calendar, pin, clock, tag, link, route, check, close, help, logout, chevron-left, chevron-right, users, info, user, list, inbox. Se guardan como componentes React en `src/components/icons/`.

## Tipografía y espaciado

- Familia: la del sistema (sin cargar fuentes externas), para velocidad.
- Escala: 12, 14, 15, 16, 17, 20, 28 px. Títulos con peso 650 a 750.
- Espaciado en múltiplos de 4 px: 4, 8, 12, 16, 24.
- Radios: 6 (controles), 10 (bloques), 14 (tarjetas y paneles).

## Colores y modo oscuro

- Todos los colores son tokens en `src/styles/tokens.css`, con valores para modo claro y oscuro.
- El modo sigue la preferencia del sistema. Un selector manual queda para más adelante.
- Contraste mínimo WCAG AA en texto normal (4.5:1) y en controles (3:1).

## Accesibilidad

- Áreas táctiles de 44 px mínimo.
- Foco visible en todos los controles.
- Imágenes decorativas con aria-hidden. Botones de solo icono con aria-label.
- Respeta prefers-reduced-motion.
- Formularios con etiqueta visible, mensajes de error junto al campo y aria-invalid.
- Orden de tabulación lógico. Cerrar el detalle con Escape.

## Estados de carga y error

- Cargando: esqueleto con las mismas proporciones de la tarjeta.
- Vacío: mensaje claro con el siguiente paso. Ejemplo: "Aún no hay carreras aprobadas este mes."
- Error: "No pudimos guardar tu voto. Intenta de nuevo." con botón para reintentar.

## Textos

- Tono cercano, en español de Chile, tuteo.
- Frases cortas y verbos de acción: "Votá", "Aprobar", "Ver detalle".
- Fechas: "sábado 14 de febrero de 2027". Montos: "$15.000".
- Sin mayúsculas sostenidas ni signos de exclamación.

## Criterios de revisión visual

- Revisar cada pantalla en 360 px, 390 px y escritorio de 1280 px.
- Sin scroll horizontal en ningún ancho.
- Sin emojis en ningún texto.
