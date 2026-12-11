import "server-only";
import { createClient } from "@supabase/supabase-js";

// Cliente de Supabase con la secret key. Solo existe en el servidor; nunca llega al navegador.
export function clienteServidor() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  const claveSecreta = process.env.SUPABASE_SECRET_KEY ?? "";
  if (url === "" || claveSecreta === "") {
    throw new Error("Faltan NEXT_PUBLIC_SUPABASE_URL o SUPABASE_SECRET_KEY.");
  }
  return createClient(url, claveSecreta, { auth: { persistSession: false } });
}
