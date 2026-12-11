import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { buscarPersona, type Persona } from "@/domain/usuarios";
import { listarPersonas } from "@/server/personas";
import { leerUsuarioDeToken, NOMBRE_COOKIE } from "@/server/sesion";

// Devuelve la persona de la sesión actual, o null. Verifica la firma y que la persona siga autorizada en la base.
export async function sesionActual(): Promise<Persona | null> {
  const jar = await cookies();
  const usuario = await leerUsuarioDeToken(jar.get(NOMBRE_COOKIE)?.value);
  if (usuario === null) return null;
  return buscarPersona(await listarPersonas(), usuario);
}

// Para páginas protegidas: si no hay sesión válida, redirige a /login.
export async function exigirSesion(): Promise<Persona> {
  const persona = await sesionActual();
  if (persona === null) redirect("/login");
  return persona;
}
