import { z } from "zod";

// Entrada del formulario de acceso. Solo letras y números, entre 3 y 20 caracteres.
export const esquemaAcceso = z.object({
  usuario: z
    .string()
    .trim()
    .min(3, "El nombre de usuario tiene al menos 3 caracteres.")
    .max(20, "El nombre de usuario tiene como máximo 20 caracteres.")
    .regex(/^[A-Za-z0-9]+$/, "Usa solo letras y números."),
});

export type DatosAcceso = z.infer<typeof esquemaAcceso>;
