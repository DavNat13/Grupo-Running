import "server-only";
import type { Carrera } from "@/domain/carreras";
import type { Novedad } from "@/domain/novedades";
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

// Carreras aprobadas o pendientes que cambiaron en los últimos días, para el panel de novedades.
export async function novedadesDesde(desdeIso: string): Promise<Novedad[]> {
  const { data, error } = await clienteServidor()
    .from("carreras")
    .select("id, nombre, fecha, lugar, estado, actualizado_en")
    .in("estado", ["aprobada", "pendiente"])
    .gte("actualizado_en", desdeIso)
    .order("actualizado_en", { ascending: false })
    .limit(30);
  if (error !== null) {
    throw new Error("No se pudieron leer las novedades.");
  }
  return (data ?? []) as Novedad[];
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

// Lugares de las carreras aprobadas desde una fecha, para contar por ciudad.
export async function lugaresFuturos(
  desdeIso: string,
): Promise<{ lugar: string }[]> {
  const { data, error } = await clienteServidor()
    .from("carreras")
    .select("lugar")
    .eq("estado", "aprobada")
    .gte("fecha", desdeIso)
    .limit(2000);
  if (error !== null) {
    throw new Error("No se pudieron contar las carreras.");
  }
  return (data ?? []) as { lugar: string }[];
}

// Carreras aprobadas y futuras de una ciudad. La ciudad llega ya validada contra la lista fija.
export async function carrerasDeCiudad(
  ciudad: string,
  desdeIso: string,
): Promise<Carrera[]> {
  const { data, error } = await clienteServidor()
    .from("carreras")
    .select(COLUMNAS)
    .eq("estado", "aprobada")
    .gte("fecha", desdeIso)
    .ilike("lugar", `%${ciudad}%`)
    .order("fecha", { ascending: true })
    .limit(200);
  if (error !== null) {
    throw new Error("No se pudieron leer las carreras de la ciudad.");
  }
  return (data ?? []) as Carrera[];
}
