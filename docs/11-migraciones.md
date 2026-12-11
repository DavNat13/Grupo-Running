# Migraciones automáticas de Supabase

Flujo: `.github/workflows/migraciones.yml` usa la CLI de Supabase (versión fijada en 3.6.0).

- **En cada PR que cambia `supabase/migrations/`:** corre `supabase db push --dry-run` y muestra qué se aplicaría. No modifica la base.
- **Al fusionar en `main`:** el job `aplicar` se detiene en el entorno `produccion`, que exige aprobación de David. Solo después corre `supabase db push`.

## Secretos necesarios

Se configuran en GitHub → Settings → Secrets and variables → Actions:

| Nombre | Qué es | Dónde se obtiene |
|---|---|---|
| `SUPABASE_ACCESS_TOKEN` | Token de acceso personal de Supabase | Supabase → Account → Access Tokens |
| `SUPABASE_DB_PASSWORD` | Contraseña de la base de datos | La que se guardó al crear el proyecto |
| `SUPABASE_PROJECT_ID` | Identificador del proyecto | En la URL del proyecto (`https://<id>.supabase.co`) |

Nunca van en el repositorio ni en el código. El token es sensible: si alguna vez se expone, se revoca en Supabase y se crea otro.

## Puesta en marcha (una sola vez)

Las migraciones 0001 a 0005 ya se aplicaron a mano en el SQL Editor. La CLI no lo sabe todavía, así que intentaría volver a aplicarlas. Antes de activar el flujo, hay que registrar esas migraciones como aplicadas. Desde tu computador:

```powershell
cd C:\Grupo-Running
supabase link --project-ref <id-del-proyecto>
supabase migration list
```

Revisa la salida de `migration list`. Si las cinco aparecen solo en local y no en remoto, registra las que ya están aplicadas con `supabase migration repair --status applied <versión>` para cada una. Después, `supabase db push --dry-run` debe decir que no hay nada pendiente.

Si el comando no reconoce las versiones `0001` a `0005` (la CLI espera un prefijo de fecha), dime qué muestra y lo ajusto antes de tocar nada.

## Revisión

Cada PR de migraciones debe incluir el resultado del dry-run y la sección "Seguridad" de `10-infraestructura-seguridad.md`. Una migración nunca se edita después de aplicada; se crea una nueva.
