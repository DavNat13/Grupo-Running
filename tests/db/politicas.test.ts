import { existsSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";
import { describe, expect, it } from "vitest";

// Carga .env.local si existe. Los valores nunca se imprimen ni se escriben en el código.
if (existsSync(".env.local")) {
  process.loadEnvFile(".env.local");
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const clavePublicable = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";
const claveSecreta = process.env.SUPABASE_SECRET_KEY ?? "";
const configurado = url !== "" && clavePublicable !== "" && claveSecreta !== "";

const TABLAS = ["personas", "carreras", "votos", "bot_ejecuciones"] as const;
const opciones = { auth: { persistSession: false } };

// Los clientes se crean dentro de cada prueba, para que el archivo cargue aunque falten variables.
function clientePublico() {
  return createClient(url, clavePublicable, opciones);
}

function clienteSecreto() {
  return createClient(url, claveSecreta, opciones);
}

describe.skipIf(!configurado)("RLS con la clave publicable", () => {
  // Control positivo: con la clave secreta deben existir las 5 personas. Si falla, la base no
  // está accesible o la migración no se aplicó, y las pruebas de RLS no significan nada.
  it("control: la clave secreta ve las 5 personas", async () => {
    const { data, error } = await clienteSecreto()
      .from("personas")
      .select("usuario");
    expect(error).toBeNull();
    expect(data?.length ?? 0).toBe(5);
  });

  // La lectura de personas es la prueba fuerte: tiene 5 filas. Si RLS no estuviera activo,
  // la clave publicable vería esas filas y la prueba fallaría.
  it("no lee las filas de personas", async () => {
    const { data, error } = await clientePublico()
      .from("personas")
      .select("*")
      .limit(10);
    expect(error === null ? (data?.length ?? 0) : 0).toBe(0);
  });

  for (const tabla of TABLAS) {
    it(`no lee filas de ${tabla}`, async () => {
      const { data, error } = await clientePublico()
        .from(tabla)
        .select("*")
        .limit(10);
      expect(error === null ? (data?.length ?? 0) : 0).toBe(0);
    });
  }

  // Si la inserción tuviera éxito, se borra la fila de prueba con la clave secreta.
  it("no inserta en personas", async () => {
    const usuario = "rls-prueba-temporal";
    const { error } = await clientePublico()
      .from("personas")
      .insert({ usuario, nombre: "Prueba" });
    if (error === null) {
      await clienteSecreto().from("personas").delete().eq("usuario", usuario);
    }
    expect(error).not.toBeNull();
  });

  it("no inserta en bot_ejecuciones", async () => {
    const { data, error } = await clientePublico()
      .from("bot_ejecuciones")
      .insert({})
      .select("id");
    if (error === null && data !== null) {
      await clienteSecreto()
        .from("bot_ejecuciones")
        .delete()
        .in(
          "id",
          data.map((fila) => fila.id),
        );
    }
    expect(error).not.toBeNull();
  });
});
