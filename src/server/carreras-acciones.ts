"use server";

import "server-only";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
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

// Vuelve a la lista de pendientes con un aviso que la página muestra al cargar.
function volverAPendientes(aviso: "aprobada" | "rechazada" | "error"): never {
  redirect(`/pendientes?aviso=${aviso}`);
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
  revalidatePath("/");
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

// Aprueba una carrera pendiente. Si falla, la página muestra el error en vez de quedar muda.
export async function aprobarCarrera(formData: FormData): Promise<void> {
  await exigirSesion();
  const id = String(formData.get("id") ?? "");
  if (!PATRON_UUID.test(id)) volverAPendientes("error");

  const resultado = await decidirCarrera(id, "aprobada");
  revalidatePath("/pendientes");
  revalidatePath("/");
  volverAPendientes(resultado.ok ? "aprobada" : "error");
}

// Rechaza una carrera pendiente con el mismo aviso visible que la aprobación.
export async function rechazarCarrera(formData: FormData): Promise<void> {
  await exigirSesion();
  const id = String(formData.get("id") ?? "");
  if (!PATRON_UUID.test(id)) volverAPendientes("error");

  const resultado = await decidirCarrera(id, "rechazada");
  revalidatePath("/pendientes");
  revalidatePath("/");
  volverAPendientes(resultado.ok ? "rechazada" : "error");
}
