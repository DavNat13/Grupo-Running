import "server-only";
import type { Persona } from "@/domain/usuarios";
import { clienteServidor } from "@/server/supabase";

// Lee las personas autorizadas desde la base. La base es la fuente de verdad.
export async function listarPersonas(): Promise<Persona[]> {
  const { data, error } = await clienteServidor()
    .from("personas")
    .select("usuario, nombre");
  if (error !== null) {
    throw new Error("No se pudieron leer las personas.");
  }
  return data ?? [];
}
