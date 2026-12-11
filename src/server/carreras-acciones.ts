"use server";

import "server-only";
import { revalidatePath } from "next/cache";
import { esquemaCarrera } from "@/schemas/carrera";
import { exigirSesion } from "@/server/proteccion";
import {
  crearCarreraPendiente,
  decidirCarrera,
  editarCarreraPendiente,
} from "@/server/carreras-gestion";

export type EstadoFormulario = { error: string | null; exito: boolean };

const PATRON_UUID =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Primer mensaje de error del formulario, o null si todos los datos son válidos.
function primerError(formData: FormData): string | null {
  const resultado = esquemaCarrera.safeParse(Object.fromEntries(formData));
  return resultado.success
    ? null
    : (resultado.error.issues[0]?.message ?? "Revisa los datos.");
}

// Crea una carrera pendiente con los datos del formulario. La persona sale de la sesión.
export async function crearCarrera(
  _previo: EstadoFormulario,
  formData: FormData,
): Promise<EstadoFormulario> {
  const persona = await exigirSesion();
  const error = primerError(formData);
  if (error) return { error, exito: false };

  const datos = esquemaCarrera.parse(Object.fromEntries(formData));
  // El origen lo decide el servidor: solo "texto" si el formulario vino de una propuesta.
  const origen = formData.get("origen") === "texto" ? "texto" : "manual";
  const resultado = await crearCarreraPendiente(datos, persona.usuario, origen);
  if (!resultado.ok) return { error: resultado.error, exito: false };

  revalidatePath("/pendientes");
  return { error: null, exito: true };
}

// Edita una carrera que sigue pendiente.
export async function editarCarrera(
  _previo: EstadoFormulario,
  formData: FormData,
): Promise<EstadoFormulario> {
  await exigirSesion();
  const id = String(formData.get("id") ?? "");
  if (!PATRON_UUID.test(id))
    return { error: "Carrera no válida.", exito: false };

  const error = primerError(formData);
  if (error) return { error, exito: false };

  const datos = esquemaCarrera.parse(Object.fromEntries(formData));
  const resultado = await editarCarreraPendiente(id, datos);
  if (!resultado.ok) return { error: resultado.error, exito: false };

  revalidatePath("/pendientes");
  return { error: null, exito: true };
}

// Aprueba o rechaza una carrera pendiente. Solo personas con sesión válida.
export async function aprobarCarrera(formData: FormData): Promise<void> {
  await exigirSesion();
  const id = String(formData.get("id") ?? "");
  if (!PATRON_UUID.test(id)) return;
  await decidirCarrera(id, "aprobada");
  revalidatePath("/pendientes");
  revalidatePath("/");
}

export async function rechazarCarrera(formData: FormData): Promise<void> {
  await exigirSesion();
  const id = String(formData.get("id") ?? "");
  if (!PATRON_UUID.test(id)) return;
  await decidirCarrera(id, "rechazada");
  revalidatePath("/pendientes");
}
