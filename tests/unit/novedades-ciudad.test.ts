import { describe, expect, it } from "vitest";

import { ciudadDe, esSocialRun } from "../../src/domain/novedades";

describe("ciudades de las novedades", () => {
  it("reconoce la ciudad de un lugar", () => {
    expect(ciudadDe("Costanera, Puerto Montt")).toBe("Puerto Montt");
    expect(ciudadDe("Parque Frutillar Bajo")).toBe("Frutillar");
  });

  it("devuelve null si el lugar no es de la zona", () => {
    expect(ciudadDe("Copiapó Volcán Ojos del Salado")).toBeNull();
  });
});

describe("social run", () => {
  it("detecta la mención en el nombre o la descripción", () => {
    expect(esSocialRun("Social Run Puerto Montt 2027")).toBe(true);
    expect(esSocialRun("Corrida social-run familiar")).toBe(true);
    expect(esSocialRun("Maratón de Santiago")).toBe(false);
  });
});
