BEGIN;

-- Valores por defecto: cada carrera recibe un identificador y empieza como pendiente.
ALTER TABLE public.carreras ALTER COLUMN id SET DEFAULT gen_random_uuid();
ALTER TABLE public.carreras ALTER COLUMN estado SET DEFAULT 'pendiente';
ALTER TABLE public.votos ALTER COLUMN actualizado_en SET DEFAULT now();

-- Campos obligatorios según docs/03-arquitectura.md.
ALTER TABLE public.carreras ALTER COLUMN estado SET NOT NULL;
ALTER TABLE public.carreras ALTER COLUMN origen SET NOT NULL;
ALTER TABLE public.carreras ALTER COLUMN costo_tipo SET NOT NULL;

-- Defensa en profundidad: la base rechaza cualquier link que no sea http o https
-- (evita esquemas como javascript: aunque la aplicación falle).
ALTER TABLE public.carreras
    ADD CONSTRAINT carreras_link_http CHECK (link IS NULL OR link ~* '^https?://');

COMMIT;
