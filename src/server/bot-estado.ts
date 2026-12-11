import "server-only";
import { resumirEjecuciones, type ResumenBot } from "@/domain/bot-ejecuciones";
import { clienteServidor } from "@/server/supabase";

// Estado del bot a partir de sus últimas ejecuciones (una fila por fuente y búsqueda).
export async function estadoBot(): Promise<ResumenBot & { ahora: number }> {
  const { data, error } = await clienteServidor()
    .from("bot_ejecuciones")
    .select("iniciado_en, terminado_en, nuevas, fuentes_ok, fuentes_fallidas")
    .order("iniciado_en", { ascending: false })
    .limit(12);
  if (error !== null) {
    throw new Error("No se pudo leer el estado del bot.");
  }
  const ahora = Date.now();
  return { ...resumirEjecuciones(data ?? [], ahora), ahora };
}
