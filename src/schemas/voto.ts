import { z } from "zod";

const PATRON_UUID =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Entrada del formulario de voto. La persona no viaja aquí: se toma de la sesión firmada.
export const esquemaVoto = z.object({
  carreraId: z.string().regex(PATRON_UUID, "Carrera no válida."),
  voto: z.enum(["voy", "no_voy", "tal_vez"], { message: "Voto no válido." }),
});

export type DatosVoto = z.infer<typeof esquemaVoto>;
