"use server";

import "server-only";
import { revalidatePath } from "next/cache";
import { carreraAprobadaPorId } from "@/server/carreras";
import { exigirSesion } from "@/server/proteccion";
import { escribirVoto, votoDePersona } from "@/server/votos";
import { esquemaVoto } from "@/schemas/voto";

// Acción de voto. La persona sale de la sesión firmada, nunca del formulario.
// Votar de nuevo la misma opción quita el voto.
export async function votar(formData: FormData): Promise<void> {
  const persona = await exigirSesion();

  const datos = esquemaVoto.safeParse({
    carreraId: formData.get("carreraId"),
    voto: formData.get("voto"),
  });
  if (!datos.success) return;

  const carrera = await carreraAprobadaPorId(datos.data.carreraId);
  if (carrera === null) return;

  const actual = await votoDePersona(carrera.id, persona.usuario);
  const nuevo = actual === datos.data.voto ? null : datos.data.voto;
  await escribirVoto(carrera.id, persona.usuario, nuevo);

  revalidatePath("/");
  revalidatePath(`/carreras/${carrera.id}`);
}
