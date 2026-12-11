BEGIN;

CREATE TABLE public.bot_ejecuciones (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    iniciado_en timestamptz NOT NULL DEFAULT now(),
    terminado_en timestamptz,
    fuentes_ok integer NOT NULL DEFAULT 0 CHECK (fuentes_ok >= 0),
    fuentes_fallidas integer NOT NULL DEFAULT 0 CHECK (fuentes_fallidas >= 0),
    nuevas integer NOT NULL DEFAULT 0 CHECK (nuevas >= 0)
);

ALTER TABLE public.bot_ejecuciones ENABLE ROW LEVEL SECURITY;

COMMIT;
