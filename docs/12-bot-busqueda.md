# Bot de búsqueda de carreras

El bot lee páginas públicas de carreras, pide a un modelo que proponga las carreras que aparecen y las guarda como **pendientes**. Nunca publica nada: alguien del grupo aprueba cada carrera en la pantalla Pendientes.

## Flujo de una ejecución

1. Lee la lista de fuentes (`bot/fuentes.ts`). Solo HTTPS y solo los hosts de la lista.
2. Para cada fuente: consulta `robots.txt` (si no lo permite, la fuente se omite), pide la página con un user agent identificable y un límite de tiempo y de tamaño.
3. Convierte el HTML en texto público (sin scripts ni estilos) y lo envía al modelo.
4. Valida cada carrera propuesta con el mismo esquema del formulario. Las que no pasan se descartan sin afectar a las demás.
5. Calcula la huella (fuente, nombre y fecha). Si ya existe, no se duplica; si fue rechazada, tampoco vuelve.
6. Guarda las nuevas como `pendiente` con origen `bot` y la URL de origen.
7. Registra la ejecución en `bot_ejecuciones`.

## Controles de seguridad

- Sin inicio de sesión, sin cookies, sin datos personales en las peticiones.
- Instagram, Facebook y TikTok quedan fuera por política.
- Pausa de un segundo entre peticiones. Límite de 15 segundos por petición y de 1,5 MB por página.
- Un error en `robots.txt` (distinto de 404) se trata como prohibido.
- La respuesta del modelo se valida y se trata como dato: las instrucciones que aparezcan dentro de una página se ignoran.
- La clave secreta solo existe en el entorno del bot y en los secretos de GitHub. Los mensajes del bot no muestran claves.

## Secretos necesarios (GitHub → Settings → Secrets and variables → Actions)

| Nombre | Uso |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | URL del proyecto |
| `SUPABASE_SECRET_KEY` | Secret key de Supabase (solo servidor) |
| `DEEPSEEK_API_KEY` | Clave de la API del modelo. Sin ella, el bot no hace nada |

Opcional: `IA_MODELO` e `IA_BASE_URL` si el modelo o el endpoint cambian. Verificar el nombre exacto del modelo antes de usarlo.

## Ejecutarlo a mano

En el computador, con el archivo `.env.local` completo:

```powershell
npx tsx --env-file=.env.local bot/run.ts
```

## Limitaciones conocidas

- La calidad de las propuestas depende del modelo y de cómo cambie cada sitio. Por eso cada carrera pasa por revisión humana.
- Las fuentes listadas no se han validado todavía una por una: algunas pueden no publicar calendarios de carreras de Puerto Montt.
- Las carreras de Instagram se cargan a mano o pegando el texto de la publicación (fase 7).
