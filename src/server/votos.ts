import "server-only";
import type { VotoTexto } from "@/domain/votos";
import { clienteServidor } from "@/server/supabase";

export type VotosPorCarrera = Record<string, Record<string, VotoTexto>>;

// Votos de varias carreras, agrupados por carrera y por persona.
export async function votosDeCarreras(
  carreraIds: string[],
): Promise<VotosPorCarrera> {
  if (carreraIds.length === 0) return {};
  const { data, error } = await clienteServidor()
    .from("votos")
    .select("carrera_id, usuario, voto")
    .in("carrera_id", carreraIds);
  if (error !== null) {
    throw new Error("No se pudieron leer los votos.");
  }

  const resultado: VotosPorCarrera = {};
  for (const fila of data ?? []) {
    const porPersona = resultado[fila.carrera_id] ?? {};
    porPersona[fila.usuario] = fila.voto as VotoTexto;
    resultado[fila.carrera_id] = porPersona;
  }
  return resultado;
}
