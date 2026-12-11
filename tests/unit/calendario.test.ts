import { describe, expect, it } from "vitest";

import {
  celdasDelMes,
  esFechaValida,
  mesDesdeTexto,
  mesVecino,
  textoMes,
} from "../../src/domain/calendario";
import {
  enlaceSeguro,
  fechaLarga,
  mesCorto,
  textoCosto,
  textoHora,
} from "../../src/domain/carreras";

describe("calendario", () => {
  it("ubica el 1 de febrero de 2027 en lunes", () => {
    const celdas = celdasDelMes({ anio: 2027, mes: 2 });
    expect(celdas[0]?.fecha).toBe("2027-02-01");
    expect(celdas.length % 7).toBe(0);
  });

  it("rellena con huecos cuando el mes no empieza en lunes", () => {
    // Diciembre de 2026 empieza en martes: un hueco antes del día 1.
    const celdas = celdasDelMes({ anio: 2026, mes: 12 });
    expect(celdas[0]?.fecha).toBeNull();
    expect(celdas[1]?.fecha).toBe("2026-12-01");
  });

  it("avanza y retrocede entre años", () => {
    expect(textoMes(mesVecino({ anio: 2026, mes: 12 }, 1))).toBe("2027-01");
    expect(textoMes(mesVecino({ anio: 2027, mes: 1 }, -1))).toBe("2026-12");
  });

  it("usa el mes actual cuando el parámetro no es válido", () => {
    const hoy = new Date(Date.UTC(2026, 11, 2));
    expect(mesDesdeTexto("2026-13", hoy)).toEqual({ anio: 2026, mes: 12 });
    expect(mesDesdeTexto("2027-02", hoy)).toEqual({ anio: 2027, mes: 2 });
  });

  it("rechaza fechas inexistentes y formatos extraños", () => {
    expect(esFechaValida("2027-02-30")).toBe(false);
    expect(esFechaValida("2027-02-14")).toBe(true);
    expect(esFechaValida("14/02/2027")).toBe(false);
    expect(esFechaValida("2027-02-14<script>")).toBe(false);
  });
});

describe("presentación de carreras", () => {
  it("escribe la fecha en español", () => {
    expect(fechaLarga("2027-02-14")).toContain("14 de febrero de 2027");
  });

  it("abrevia el mes sin punto", () => {
    expect(mesCorto("2027-02-14")).toBe("feb");
  });

  it("indica costo gratis o paga con monto por confirmar", () => {
    expect(textoCosto({ costo_tipo: "gratis", monto: null })).toBe("Gratis");
    expect(textoCosto({ costo_tipo: "por_confirmar", monto: null })).toBe(
      "Costo por confirmar",
    );
    expect(textoCosto({ costo_tipo: "paga", monto: null })).toBe(
      "Paga · Por confirmar",
    );
    expect(textoCosto({ costo_tipo: "paga", monto: "$15.000" })).toBe(
      "Paga · $15.000",
    );
  });

  it("muestra la hora sin segundos o indica que falta", () => {
    expect(textoHora("07:00:00")).toBe("07:00");
    expect(textoHora(null)).toBe("Hora por confirmar");
  });

  it("solo acepta enlaces http o https", () => {
    expect(enlaceSeguro("https://corre.cl")).toBe("https://corre.cl");
    expect(enlaceSeguro("javascript:alert(1)")).toBeNull();
    expect(enlaceSeguro(null)).toBeNull();
  });
});
