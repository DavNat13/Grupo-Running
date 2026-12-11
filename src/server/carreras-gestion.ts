import "server-only";
import type { Carrera, EstadoCarrera, OrigenCarrera } from "@/domain/carreras";
import type { DatosCarrera } from "@/schemas/carrera";
import { huellaCarrera } from "@/domain/huella";
import { clienteServidor } from "@/server/supabase";

const COLUMNAS =
  "id, nombre, edicion, distancia, fecha, hora, lugar, costo_tipo, monto, link, fuente, estado, origen, notas";

export type ResultadoGestion = { ok: true } | { ok: false; error: string };

// Crea una carrera como pendiente. Nunca entra aprobada directamente.
export async function crearCarreraPendiente(
  datos: DatosCarrera,
  usuario: string,
  origen: OrigenCarrera,
): Promise<ResultadoGestion> {
  const cliente = clienteServidor();
  const huella = huellaCarrera(datos.fuente, datos.nombre, datos.fecha);

  const existente = await cliente
    .from("carreras")
    .select("estado")
    .eq("huella", huella)
    .maybeSingle();
  if (existente.error !== null) {
    return { ok: false, error: "No se pudo revisar si la carrera ya existe." };
  }
  if (existente.data !== null) {
    return existente.data.estado === "rechazada"
      ? { ok: false, error: "Esta carrera ya fue rechazada antes." }
      : { ok: false, error: "Esta carrera ya estÃ¡ registrada." };
  }

  const { error } = await cliente.from("carreras").insert({
    ...datos,
    estado: "pendiente",
    origen,
    creado_por: usuario,
    huella,
    actualizado_en: new Date().toISOString(),
  });
  if (error !== null) {
    return { ok: false, error: "No se pudo guardar la carrera." };
  }
  return { ok: true };
}

// Edita una carrera solo mientras sigue pendiente.
export async function editarCarreraPendiente(
  id: string,
  datos: DatosCarrera,
): Promise<ResultadoGestion> {
  const { data, error } = await clienteServidor()
    .from("carreras")
    .update({
      ...datos,
      huella: huellaCarrera(datos.fuente, datos.nombre, datos.fecha),
      actualizado_en: new Date().toISOString(),
    })
    .eq("id", id)
    .eq("estado", "pendiente")
    .select("id");
  if (error !== null) {
    return { ok: false, error: "No se pudo guardar los cambios." };
  }
  if ((data ?? []).length === 0) {
    return { ok: false, error: "La carrera ya no estÃ¡ pendiente." };
  }
  return { ok: true };
}

// Cambia el estado de una carrera pendiente a aprobada o rechazada.
export async function decidirCarrera(
  id: string,
  nuevo: Extract<EstadoCarrera, "aprobada" | "rechazada">,
): Promise<ResultadoGestion> {
  const { data, error } = await clienteServidor()
    .from("carreras")
    .update({ estado: nuevo, actualizado_en: new Date().toISOString() })
    .eq("id", id)
    .eq("estado", "pendiente")
    .select("id");
  if (error !== null) {
    return { ok: false, error: "No se pudo registrar la decisiÃ³n." };
  }
  if ((data ?? []).length === 0) {
    return { ok: false, error: "La carrera ya no estÃ¡ pendiente." };
  }
  return { ok: true };
}

// Cuenta las carreras que esperan decisión, para el contador del botón Pendientes.
export async function contarPendientes(): Promise<number> {
  const { count, error } = await clienteServidor()
    .from("carreras")
    .select("id", { count: "exact", head: true })
    .eq("estado", "pendiente");
  if (error !== null) {
    throw new Error("No se pudieron contar las carreras pendientes.");
  }
  return count ?? 0;
}

export async function listarPendientes(): Promise<Carrera[]> {
  const { data, error } = await clienteServidor()
    .from("carreras")
    .select(COLUMNAS)
    .eq("estado", "pendiente")
    .order("fecha", { ascending: true });
  if (error !== null) {
    throw new Error("No se pudieron leer las carreras pendientes.");
  }
  return (data ?? []) as Carrera[];
}

export async function carreraPendientePorId(
  id: string,
): Promise<Carrera | null> {
  const { data, error } = await clienteServidor()
    .from("carreras")
    .select(COLUMNAS)
    .eq("id", id)
    .eq("estado", "pendiente")
    .maybeSingle();
  if (error !== null) {
    throw new Error("No se pudo leer la carrera.");
  }
  return (data as Carrera | null) ?? null;
}
