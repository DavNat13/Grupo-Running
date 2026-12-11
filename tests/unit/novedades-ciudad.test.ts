import { describe, expect, it } from "vitest";

import {
  ciudadDe,
  coincideCiudades,
  esSocialRun,
} from "../../src/domain/novedades";

describe("ciudades de las novedades", () => {
  it("reconoce la ciudad de un lugar", () => {
    expect(ciudadDe("Costanera, Puerto Montt")).toBe("Puerto Montt");
    expect(ciudadDe("Parque Frutillar Bajo")).toBe("Frutillar");
  });

  it("devuelve null si el lugar no es de la zona", () => {
    expect(ciudadDe("Copiapó Volcán Ojos del Salado")).toBeNull();
  });

  it("muestra todo cuando no hay ciudades elegidas", () => {
    expect(coincideCiudades("Osorno", [])).toBe(true);
  });

  it("filtra por las ciudades elegidas", () => {
    expect(coincideCiudades("Puerto Montt", ["Puerto Montt"])).toBe(true);
    expect(coincideCiudades("Osorno", ["Puerto Montt"])).toBe(false);
  });
});

describe("social run", () => {
  it("detecta la mención en el nombre o la descripción", () => {
    expect(esSocialRun("Social Run Puerto Montt 2027")).toBe(true);
    expect(esSocialRun("Corrida social-run familiar")).toBe(true);
    expect(esSocialRun("Maratón de Santiago")).toBe(false);
  });
});
