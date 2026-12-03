# Arquitectura

## Estructura de carpetas

```
src/
  app/                  rutas (App Router): /, /login, /pendientes, /carreras/[id]
  components/
    icons/              iconos propios (un archivo por grupo)
    calendar/           calendario mensual
    races/              tarjetas y detalle de carrera
    votes/              botones de voto y avatares de asistencia
    layout/             cabecera, navegación, contenedores
    ui/                 botones, etiquetas, campos, estados vacíos
  domain/               reglas de negocio puras (sin React ni base de datos)
  server/               acceso a Supabase, sesión y acciones del servidor
  schemas/              esquemas zod
  lib/                  utilidades (fechas, formatos, escape)
bot/
  sources/              un archivo por sitio de carreras
  run.ts                ejecución y guardado como pendientes
supabase/
  migrations/           cambios de base de datos versionados
tests/
  unit/                 Vitest
  e2e/                  Playwright
docs/                   documentación del proyecto
```

## Flujo de datos

1. Las páginas que leen datos son componentes de servidor. Llaman a funciones de `src/server/` y reciben datos ya listos.
2. Las escrituras (votar, cargar, aprobar) son acciones del servidor. Cada una: valida con zod, comprueba la sesión, aplica reglas de `src/domain/`, escribe en Supabase y actualiza la página.
3. El navegador nunca consulta Supabase directamente. Solo recibe HTML y respuestas de las acciones.
4. Tras un voto, la página se revalida. Se evita realtime en el navegador para no abrir lectura anónima.

## Modelo de datos

```
personas
  usuario       text  primary key      -- Jose31, Felipe32, ...
  nombre        text  not null         -- José, Felipe, ...

carreras
  id                uuid  primary key
  nombre            text  not null
  edicion           text
  distancia         text  not null
  fecha             date  not null
  hora              time  null
  lugar             text  not null
  costo_tipo        text  check (costo_tipo in ('gratis','paga'))
  monto             text  null
  link              text  null        -- solo http o https
  fuente            text  not null
  url_origen        text  null
  estado            text  check (estado in ('pendiente','aprobada','rechazada'))
  origen            text  check (origen in ('manual','bot','texto'))
  notas             text  null
  huella            text  unique      -- hash de fuente + nombre + fecha, evita duplicados
  creado_por        text  references personas(usuario)
  creado_en         timestamptz  default now()
  actualizado_en    timestamptz

votos
  carrera_id        uuid  references carreras(id) on delete cascade
  usuario           text  references personas(usuario)
  voto              text  check (voto in ('voy','no_voy','tal_vez'))
  actualizado_en    timestamptz
  primary key (carrera_id, usuario)

bot_ejecuciones
  id                uuid  primary key
  iniciado_en       timestamptz
  terminado_en      timestamptz
  fuentes_ok        int
  fuentes_fallidas  int
  nuevas            int
```

Reglas en la base: RLS activado en las cuatro tablas, sin políticas para el rol anónimo. La clave de servicio solo existe en el servidor y en GitHub Actions.

## Sesión

- Al entrar, el servidor valida el nombre de usuario contra `personas`.
- Si es válido, guarda en una cookie httpOnly, Secure y SameSite=Lax un token firmado con el usuario y una fecha de vencimiento de 30 días.
- Cada acción del servidor lee la cookie, verifica la firma y carga la persona.
- Cerrar sesión borra la cookie.

## Bot de búsqueda

- Cada fuente es un módulo con la misma interfaz: nombre, URLs, función que extrae carreras de un HTML.
- El bot descarga, extrae, valida con zod, calcula la huella y guarda solo las carreras nuevas como pendientes.
- Si una carrera ya existe con la misma huella, no se duplica. Si fue rechazada, tampoco vuelve.
- Si una fuente falla, las demás siguen. El resultado de cada ejecución queda en `bot_ejecuciones`.
- Se respeta robots.txt, se espera al menos un segundo entre peticiones y se identifica con un user agent genérico sin datos personales.

## Texto pegado con IA

- El usuario pega el texto de una publicación.
- Un modelo devuelve un JSON con los campos de la carrera.
- zod valida el JSON. Si falla, se muestra el formulario vacío con el texto original.
- La carrera se guarda como pendiente con origen `texto`. Una persona la revisa antes de aprobar.
