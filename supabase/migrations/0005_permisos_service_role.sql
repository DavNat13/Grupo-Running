BEGIN;

-- El servidor usa la secret key, que corresponde al rol service_role. RLS no bloquea a ese rol,
-- pero necesita permisos de tabla para leer y escribir.
GRANT SELECT, INSERT, UPDATE, DELETE ON
    public.personas,
    public.carreras,
    public.votos,
    public.bot_ejecuciones
TO service_role;

-- Principio de mínimo privilegio: el navegador (anon) y los usuarios autenticados no tienen
-- acceso directo a las tablas. Todo pasa por el servidor.
REVOKE ALL ON
    public.personas,
    public.carreras,
    public.votos,
    public.bot_ejecuciones
FROM anon, authenticated;

COMMIT;
