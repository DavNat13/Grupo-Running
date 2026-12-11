import "server-only";
import { unstable_cache } from "next/cache";
import type { Persona } from "@/domain/usuarios";
import { clienteServidor } from "@/server/supabase";

// Lee las personas autorizadas desde la base. La base es la fuente de verdad.
// Cambian muy poco, así que se guardan en caché una hora y no se piden en cada visita.
export const listarPersonas = unstable_cache(
  async (): Promise<Persona[]> => {
    const { data, error } = await clienteServidor()
      .from("personas")
      .select("usuario, nombre");
    if (error !== null) {
      throw new Error("No se pudieron leer las personas.");
    }
    return data ?? [];
  },
  ["personas"],
  { revalidate: 3600 },
);
