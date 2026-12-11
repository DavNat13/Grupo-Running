import "server-only";
import type { Carrera } from "@/domain/carreras";
import { clienteServidor } from "@/server/supabase";

const COLUMNAS =
  "id, nombre, edicion, distancia, fecha, hora, lugar, costo_tipo, monto, link, fuente, estado, origen, notas";

const PATRON_UUID =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Carreras aprobadas en un rango de fechas. Solo estas llegan al calendario.
export async function carrerasAprobadas(
  desde: string,
  hasta: string,
): Promise<Carrera[]> {
  const { data, error } = await clienteServidor()
    .from("carreras")
    .select(COLUMNAS)
    .eq("estado", "aprobada")
    .gte("fecha", desde)
    .lte("fecha", hasta)
    .order("fecha", { ascending: true });
  if (error !== null) {
    throw new Error("No se pudieron leer las carreras.");
  }
  return (data ?? []) as Carrera[];
}

// Carrera aprobada por id. Un id con formato inválido no llega a la base.
export async function carreraAprobadaPorId(
  id: string,
): Promise<Carrera | null> {
  if (!PATRON_UUID.test(id)) return null;
  const { data, error } = await clienteServidor()
    .from("carreras")
    .select(COLUMNAS)
    .eq("id", id)
    .eq("estado", "aprobada")
    .maybeSingle();
  if (error !== null) {
    throw new Error("No se pudo leer la carrera.");
  }
  return (data as Carrera | null) ?? null;
}
