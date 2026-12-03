import { describe, expect, it } from "vitest";
import PaginaInicio from "../../src/app/page";

describe("página raíz", () => {
  it("se puede renderizar sin contenido", () => {
    expect(PaginaInicio()).toBeNull();
  });
});
