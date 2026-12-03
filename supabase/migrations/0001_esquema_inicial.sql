BEGIN;

CREATE TABLE public.personas (
    usuario text PRIMARY KEY,
    nombre text NOT NULL
);

CREATE TABLE public.carreras (
    id uuid PRIMARY KEY,
    nombre text NOT NULL,
    edicion text,
    distancia text NOT NULL,
    fecha date NOT NULL,
    hora time,
    lugar text NOT NULL,
    costo_tipo text CHECK (costo_tipo IN ('gratis', 'paga')),
    monto text,
    link text,
    fuente text NOT NULL,
    url_origen text,
    estado text CHECK (estado IN ('pendiente', 'aprobada', 'rechazada')),
    origen text CHECK (origen IN ('manual', 'bot', 'texto')),
    notas text,
    huella text UNIQUE,
    creado_por text REFERENCES public.personas(usuario),
    creado_en timestamptz DEFAULT now(),
    actualizado_en timestamptz
);

CREATE TABLE public.votos (
    carrera_id uuid REFERENCES public.carreras(id) ON DELETE CASCADE,
    usuario text REFERENCES public.personas(usuario),
    voto text CHECK (voto IN ('voy', 'no_voy', 'tal_vez')),
    actualizado_en timestamptz,
    PRIMARY KEY (carrera_id, usuario)
);

ALTER TABLE public.personas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.carreras ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.votos ENABLE ROW LEVEL SECURITY;

COMMIT;
