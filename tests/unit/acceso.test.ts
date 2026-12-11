import { beforeEach, describe, expect, it, vi } from "vitest";

// Los módulos de servidor llevan "server-only", que solo se resuelve dentro de Next.
vi.mock("server-only", () => ({}));

import { buscarPersona, type Persona } from "../../src/domain/usuarios";
import { esquemaAcceso } from "../../src/schemas/acceso";
import { permitirIntento } from "../../src/server/limite";
import { crearTokenSesion, leerUsuarioDeToken } from "../../src/server/sesion";

const PERSONAS: Persona[] = [
  { usuario: "Jose31", nombre: "José" },
  { usuario: "Angel30", nombre: "Ángel" },
];

describe("esquema de acceso", () => {
  it("acepta un nombre de usuario válido y recorta los espacios", () => {
    const resultado = esquemaAcceso.safeParse({ usuario: "  Jose31  " });
    expect(resultado.success).toBe(true);
    expect(resultado.success && resultado.data.usuario).toBe("Jose31");
  });

  it("rechaza nombres demasiado cortos, demasiado largos o con símbolos", () => {
    expect(esquemaAcceso.safeParse({ usuario: "ab" }).success).toBe(false);
    expect(esquemaAcceso.safeParse({ usuario: "a".repeat(21) }).success).toBe(
      false,
    );
    expect(esquemaAcceso.safeParse({ usuario: "Jose31; DROP" }).success).toBe(
      false,
    );
    expect(esquemaAcceso.safeParse({ usuario: "<script>" }).success).toBe(
      false,
    );
  });
});

describe("búsqueda de personas", () => {
  it("encuentra a la persona sin distinguir mayúsculas", () => {
    expect(buscarPersona(PERSONAS, "jose31")?.nombre).toBe("José");
  });

  it("devuelve null para un usuario que no está autorizado", () => {
    expect(buscarPersona(PERSONAS, "intruso1")).toBeNull();
  });
});

describe("límite de intentos", () => {
  beforeEach(() => {
    vi.useRealTimers();
  });

  it("bloquea después de 5 intentos dentro de la ventana", () => {
    const ip = "10.0.0.1";
    const inicio = 1_000_000;
    for (let i = 0; i < 5; i++) {
      expect(permitirIntento(ip, inicio)).toBe(true);
    }
    expect(permitirIntento(ip, inicio)).toBe(false);
  });

  it("vuelve a permitir cuando pasa la ventana", () => {
    const ip = "10.0.0.2";
    const inicio = 2_000_000;
    for (let i = 0; i < 5; i++) permitirIntento(ip, inicio);
    expect(permitirIntento(ip, inicio + 16 * 60 * 1000)).toBe(true);
  });
});

describe("sesión firmada", () => {
  beforeEach(() => {
    process.env.SESSION_SECRET = "x".repeat(40);
  });

  it("recupera el usuario de un token válido", async () => {
    const token = await crearTokenSesion("Jose31");
    expect(await leerUsuarioDeToken(token)).toBe("Jose31");
  });

  it("rechaza un token alterado", async () => {
    const token = await crearTokenSesion("Jose31");
    const alterado = token.slice(0, -2) + (token.endsWith("aa") ? "bb" : "aa");
    expect(await leerUsuarioDeToken(alterado)).toBeNull();
  });

  it("rechaza un token firmado con otro secreto", async () => {
    const token = await crearTokenSesion("Jose31");
    process.env.SESSION_SECRET = "y".repeat(40);
    expect(await leerUsuarioDeToken(token)).toBeNull();
  });

  it("no acepta una sesión ausente", async () => {
    expect(await leerUsuarioDeToken(undefined)).toBeNull();
  });
});
