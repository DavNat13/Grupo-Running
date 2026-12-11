BEGIN;

-- Permite el tercer estado de costo: carreras cuyo costo aun no se conoce.
ALTER TABLE public.carreras DROP CONSTRAINT IF EXISTS carreras_costo_tipo_check;
ALTER TABLE public.carreras
    ADD CONSTRAINT carreras_costo_tipo_check
    CHECK (costo_tipo IN ('gratis', 'paga', 'por_confirmar'));

COMMIT;