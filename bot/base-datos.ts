import { createClient } from "@supabase/supabase-js";
import { huellaCarrera } from "../src/domain/huella";
import type { DatosCarrera } from "../src/schemas/carrera";
import { claveNombre } from "./comun";

// Acceso del bot a la base con la clave secreta. Solo escribe carreras pendientes y registros de ejecución.
function cliente() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  const clave = process.env.SUPABASE_SECRET_KEY ?? "";
  if (url === "" || clave === "") {
    throw new Error("Faltan NEXT_PUBLIC_SUPABASE_URL o SUPABASE_SECRET_KEY.");
  }
  return createClient(url, clave, { auth: { persistSession: false } });
}

export async function iniciarEjecucion(): Promise<string> {
  const { data, error } = await cliente()
    .from("bot_ejecuciones")
    .insert({})
    .select("id")
    .single();
  if (error !== null || data === null)
    throw new Error("No se pudo registrar la ejecución.");
  return data.id;
}

export async function cerrarEjecucion(
  id: string,
  resumen: { fuentesOk: number; fuentesFallidas: number; nuevas: number },
): Promise<void> {
  const { error } = await cliente()
    .from("bot_ejecuciones")
    .update({
      terminado_en: new Date().toISOString(),
      fuentes_ok: resumen.fuentesOk,
      fuentes_fallidas: resumen.fuentesFallidas,
      nuevas: resumen.nuevas,
    })
    .eq("id", id);
  if (error !== null)
    throw new Error("No se pudo cerrar el registro de la ejecución.");
}

// Misma carrera ya guardada desde otra fuente: mismo día y mismo nombre, o mismo enlace.
async function existeOtraFuente(
  db: ReturnType<typeof cliente>,
  carrera: DatosCarrera,
): Promise<boolean> {
  const { data, error } = await db
    .from("carreras")
    .select("nombre, link")
    .eq("fecha", carrera.fecha);
  if (error !== null)
    throw new Error("No se pudo revisar carreras de la misma fecha.");
  const clave = claveNombre(carrera.nombre);
  return (data ?? []).some(
    (fila) =>
      claveNombre(fila.nombre) === clave ||
      (carrera.link !== null && fila.link === carrera.link),
  );
}

// Guarda las carreras nuevas como pendientes. Las que ya existen (incluidas las rechazadas) no se tocan.
export async function guardarPendientes(
  carreras: DatosCarrera[],
  urlOrigen: string,
): Promise<{ nuevas: number; existentes: number }> {
  const db = cliente();
  let nuevas = 0;
  let existentes = 0;

  for (const carrera of carreras) {
    const huella = huellaCarrera(carrera.fuente, carrera.nombre, carrera.fecha);
    const previa = await db
      .from("carreras")
      .select("id")
      .eq("huella", huella)
      .maybeSingle();
    if (previa.error !== null)
      throw new Error("No se pudo revisar una carrera existente.");
    if (previa.data !== null || (await existeOtraFuente(db, carrera))) {
      existentes += 1;
      continue;
    }

    const insercion = await db.from("carreras").insert({
      ...carrera,
      estado: "pendiente",
      origen: "bot",
      url_origen: carrera.link ?? urlOrigen,
      creado_por: null,
      huella,
      actualizado_en: new Date().toISOString(),
    });
    if (insercion.error !== null)
      throw new Error(
        `No se pudo guardar una carrera pendiente: ${insercion.error.message}`,
      );
    nuevas += 1;
  }
  return { nuevas, existentes };
}
