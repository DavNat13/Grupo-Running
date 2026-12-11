import { describe, expect, it } from "vitest";

import { normalizarUsuario } from "../../src/domain/usuarios";

describe("prueba de humo del dominio", () => {
  it("normaliza un nombre de usuario", () => {
    expect(normalizarUsuario("  Jose31 ")).toBe("jose31");
  });
});
