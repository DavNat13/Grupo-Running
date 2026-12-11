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

// Voto actual de una persona en una carrera, o null si no ha votado.
export async function votoDePersona(
  carreraId: string,
  usuario: string,
): Promise<VotoTexto | null> {
  const { data, error } = await clienteServidor()
    .from("votos")
    .select("voto")
    .eq("carrera_id", carreraId)
    .eq("usuario", usuario)
    .maybeSingle();
  if (error !== null) {
    throw new Error("No se pudo leer el voto.");
  }
  return (data?.voto as VotoTexto | undefined) ?? null;
}

// Guarda el voto de una persona, o lo quita si nuevoVoto es null.
export async function escribirVoto(
  carreraId: string,
  usuario: string,
  nuevoVoto: VotoTexto | null,
): Promise<void> {
  const cliente = clienteServidor();
  const resultado =
    nuevoVoto === null
      ? await cliente
          .from("votos")
          .delete()
          .eq("carrera_id", carreraId)
          .eq("usuario", usuario)
      : await cliente.from("votos").upsert(
          {
            carrera_id: carreraId,
            usuario,
            voto: nuevoVoto,
            actualizado_en: new Date().toISOString(),
          },
          { onConflict: "carrera_id,usuario" },
        );
  if (resultado.error !== null) {
    throw new Error("No se pudo guardar el voto.");
  }
}
