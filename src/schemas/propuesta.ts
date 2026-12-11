import { z } from "zod";

export const LIMITE_TEXTO = 4000;

// Texto pegado por la persona. Se recorta y se limita antes de cualquier envío.
export const esquemaTextoPegado = z
  .string()
  .trim()
  .min(20, "Pega un texto con los datos de la carrera.")
  .max(
    LIMITE_TEXTO,
    `El texto puede tener como máximo ${LIMITE_TEXTO} caracteres.`,
  );

// Respuesta del modelo. Todo es opcional y texto: el modelo propone, la persona decide.
const campoTexto = z
  .union([z.string(), z.null()])
  .optional()
  .transform((valor) =>
    typeof valor === "string" ? valor.trim().slice(0, 500) : "",
  );

export const esquemaPropuesta = z.object({
  nombre: campoTexto,
  edicion: campoTexto,
  distancia: campoTexto,
  fecha: campoTexto,
  hora: campoTexto,
  lugar: campoTexto,
  costo_tipo: campoTexto,
  monto: campoTexto,
  link: campoTexto,
  fuente: campoTexto,
  notas: campoTexto,
});

export type PropuestaCarrera = z.infer<typeof esquemaPropuesta>;

// Solo se aceptan valores de costo conocidos; cualquier otro texto se descarta.
export function costoPermitido(
  valor: string,
): "gratis" | "paga" | "por_confirmar" | "" {
  const normalizado = valor.toLowerCase();
  if (normalizado === "gratis" || normalizado === "paga") return normalizado;
  if (normalizado === "por_confirmar") return "por_confirmar";
  return "";
}
