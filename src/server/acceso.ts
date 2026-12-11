"use server";

import "server-only";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { buscarPersona } from "@/domain/usuarios";
import { esquemaAcceso } from "@/schemas/acceso";
import { permitirIntento } from "@/server/limite";
import { listarPersonas } from "@/server/personas";
import {
  crearTokenSesion,
  NOMBRE_COOKIE,
  OPCIONES_COOKIE,
} from "@/server/sesion";

export type EstadoAcceso = { error: string | null };

const MENSAJE_GENERICO = "No pudimos iniciar sesión con ese nombre de usuario.";

async function ipDeCliente(): Promise<string> {
  const cabeceras = await headers();
  const reenviada = cabeceras.get("x-forwarded-for") ?? "";
  return reenviada.split(",")[0]?.trim() || "desconocida";
}

export async function entrar(
  _previo: EstadoAcceso,
  formData: FormData,
): Promise<EstadoAcceso> {
  if (!permitirIntento(await ipDeCliente())) {
    return {
      error:
        "Hubo demasiados intentos. Espera unos minutos y vuelve a intentarlo.",
    };
  }

  const resultado = esquemaAcceso.safeParse({
    usuario: formData.get("usuario"),
  });
  if (!resultado.success) {
    return { error: resultado.error.issues[0]?.message ?? MENSAJE_GENERICO };
  }

  const persona = buscarPersona(await listarPersonas(), resultado.data.usuario);
  if (persona === null) {
    return { error: MENSAJE_GENERICO };
  }

  const jar = await cookies();
  jar.set(
    NOMBRE_COOKIE,
    await crearTokenSesion(persona.usuario),
    OPCIONES_COOKIE,
  );
  redirect("/");
}

export async function cerrarSesion(): Promise<void> {
  const jar = await cookies();
  jar.delete(NOMBRE_COOKIE);
  redirect("/login");
}
