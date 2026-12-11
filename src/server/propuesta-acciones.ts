"use server";

import "server-only";
import { valoresDesde } from "@/domain/propuesta";
import { esquemaTextoPegado } from "@/schemas/propuesta";
import { extraerCarrera, type ResultadoIA } from "@/server/ia";
import { exigirSesion } from "@/server/proteccion";

export type ResultadoPropuesta =
  { ok: true; valores: Record<string, string> } | { ok: false; error: string };

const MENSAJES: Record<Exclude<ResultadoIA, { ok: true }>["motivo"], string> = {
  desactivada:
    "La carga desde texto no está activa todavía. Puedes llenar el formulario a mano.",
  fallo:
    "No se pudo consultar el modelo. Intenta de nuevo o llena el formulario a mano.",
  "respuesta-invalida":
    "No se pudieron leer los datos del texto. Revisa el texto o llena el formulario a mano.",
};

// Pide una propuesta a partir del texto pegado. No guarda nada: solo devuelve valores para revisar.
export async function proponerDesdeTexto(
  textoCrudo: string,
): Promise<ResultadoPropuesta> {
  await exigirSesion();

  const texto = esquemaTextoPegado.safeParse(textoCrudo);
  if (!texto.success) {
    return {
      ok: false,
      error: texto.error.issues[0]?.message ?? "Texto no válido.",
    };
  }

  const resultado = await extraerCarrera(texto.data);
  if (!resultado.ok) return { ok: false, error: MENSAJES[resultado.motivo] };

  return { ok: true, valores: valoresDesde(resultado.propuesta) };
}
