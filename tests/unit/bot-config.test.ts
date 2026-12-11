import { describe, expect, it } from "vitest";

import { redactar } from "../../bot/redaccion";
import { variablesFaltantes } from "../../bot/config";

describe("redaccion de errores del bot", () => {
  it("oculta cada secreto en el mensaje", () => {
    const error = new Error(
      "fallo con clave-secreta-123 en la URL https://x.supabase.co",
    );
    const texto = redactar(error, [
      "clave-secreta-123",
      "https://x.supabase.co",
    ]);
    expect(texto).not.toContain("clave-secreta-123");
    expect(texto).not.toContain("x.supabase.co");
    expect(texto).toContain("***");
  });

  it("no altera un mensaje sin secretos", () => {
    expect(redactar(new Error("sin datos sensibles"), ["abc"])).toBe(
      "Error: sin datos sensibles",
    );
  });

  it("acepta errores que no son Error", () => {
    expect(redactar("texto plano", [])).toBe("texto plano");
  });
});

describe("variables del bot", () => {
  it("informa solo el nombre de las variables que faltan", () => {
    const faltantes = variablesFaltantes({
      NEXT_PUBLIC_SUPABASE_URL: "https://x",
      SUPABASE_SECRET_KEY: "",
    });
    expect(faltantes).toEqual(["SUPABASE_SECRET_KEY"]);
  });

  it("no hay faltantes cuando las dos variables existen", () => {
    expect(
      variablesFaltantes({
        NEXT_PUBLIC_SUPABASE_URL: "https://x",
        SUPABASE_SECRET_KEY: "k",
      }),
    ).toEqual([]);
  });
});
