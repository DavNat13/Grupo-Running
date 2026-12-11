BEGIN;

INSERT INTO public.personas (usuario, nombre) VALUES
    ('Jose31', 'José'),
    ('Felipe32', 'Felipe'),
    ('Angel30', 'Ángel'),
    ('Paula33', 'Paula'),
    ('David77', 'David')
ON CONFLICT (usuario) DO NOTHING;

COMMIT;
