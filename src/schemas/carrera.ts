import { z } from "zod";
import { esFechaValida } from "@/domain/calendario";

// Datos de una carrera tal como llegan del formulario. Cada campo se valida y se recorta.
const textoOpcional = (maximo: number) =>
  z
    .string()
    .trim()
    .max(maximo, `Máximo ${maximo} caracteres.`)
    .optional()
    .transform((valor) => (valor && valor.length > 0 ? valor : null));

export const esquemaCarrera = z.object({
  nombre: z
    .string()
    .trim()
    .min(3, "El nombre tiene al menos 3 caracteres.")
    .max(120, "El nombre tiene como máximo 120 caracteres."),
  edicion: textoOpcional(60),
  distancia: z.string().trim().min(1, "Indica las distancias.").max(80),
  fecha: z
    .string()
    .refine((valor) => esFechaValida(valor), "La fecha no es válida."),
  hora: z
    .string()
    .trim()
    .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "La hora debe tener formato HH:MM.")
    .optional()
    .or(z.literal(""))
    .transform((valor) => (valor ? valor : null)),
  lugar: z.string().trim().min(3, "Indica el lugar.").max(200),
  costo_tipo: z.enum(["gratis", "paga", "por_confirmar"], {
    message: "Indica si es gratis, paga o por confirmar.",
  }),
  monto: textoOpcional(40),
  link: textoOpcional(500).refine(
    (valor) => valor === null || /^https?:\/\//i.test(valor),
    "El link debe empezar por http:// o https://.",
  ),
  fuente: z.string().trim().min(2, "Indica la fuente.").max(120),
  notas: textoOpcional(1000),
});

export type DatosCarrera = z.infer<typeof esquemaCarrera>;
