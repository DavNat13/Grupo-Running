import { describe, expect, it } from "vitest";

import type { Carrera } from "../../src/domain/carreras";
import {
  aplicarFiltros,
  filtrosDesde,
  hayFiltrosActivos,
  opcionesDe,
} from "../../src/domain/pendientes-filtros";
import {
  resumirEjecuciones,
  tiempoRelativo,
  type EjecucionBot,
} from "../../src/domain/bot-ejecuciones";

function carrera(datos: Partial<Carrera>): Carrera {
  return {
    id: "00000000-0000-0000-0000-000000000001",
    nombre: "Corrida",
    edicion: null,
    distancia: "5K",
    fecha: "2027-02-14",
    hora: null,
    lugar: "Puerto Montt",
    costo_tipo: "paga",
    monto: null,
    link: null,
    fuente: "corre.cl",
    estado: "pendiente",
    origen: "bot",
    notas: null,
    ...datos,
  };
}

const LISTA = [
  carrera({ nombre: "Trail Ñuble", lugar: "Chillán", fecha: "2027-03-01" }),
  carrera({
    nombre: "Corrida Solidaria",
    lugar: "Puerto Montt",
    fuente: "running.life",
    origen: "manual",
    costo_tipo: "gratis",
    fecha: "2027-02-14",
  }),
  carrera({
    nombre: "Medio Maratón",
    lugar: "Osorno",
    fuente: "cronoschile.cl",
    costo_tipo: "por_confirmar",
    origen: "texto",
    fecha: "2027-02-20",
  }),
];

describe("filtros de pendientes", () => {
  it("convierte parámetros no válidos en filtros neutros", () => {
    const filtros = filtrosDesde({
      origen: "inventado",
      costo: "barato",
      mes: "2027-13x",
      fuente: undefined,
      q: "  ",
    });
    expect(filtros).toEqual({
      origen: "todos",
      costo: "todos",
      fuente: "todas",
      mes: "todos",
      texto: "",
    });
    expect(hayFiltrosActivos(filtros)).toBe(false);
  });

  it("filtra por origen, costo, fuente y mes a la vez", () => {
    const filtros = filtrosDesde({
      origen: "manual",
      costo: "gratis",
      fuente: "running.life",
      mes: "2027-02",
    });
    expect(aplicarFiltros(LISTA, filtros).map((c) => c.nombre)).toEqual([
      "Corrida Solidaria",
    ]);
  });

  it("busca en nombre y lugar sin importar tildes ni mayúsculas", () => {
    expect(
      aplicarFiltros(LISTA, filtrosDesde({ q: "NUBLE" })).map((c) => c.nombre),
    ).toEqual(["Trail Ñuble"]);
    expect(
      aplicarFiltros(LISTA, filtrosDesde({ q: "osorno" })).map((c) => c.nombre),
    ).toEqual(["Medio Maratón"]);
  });

  it("filtra por el estado de costo por confirmar", () => {
    expect(
      aplicarFiltros(LISTA, filtrosDesde({ costo: "por_confirmar" })).map(
        (c) => c.nombre,
      ),
    ).toEqual(["Medio Maratón"]);
  });

  it("ofrece solo las fuentes y meses que existen en la lista", () => {
    expect(opcionesDe(LISTA)).toEqual({
      fuentes: ["corre.cl", "cronoschile.cl", "running.life"],
      meses: ["2027-02", "2027-03"],
    });
  });
});

const AHORA = Date.parse("2026-12-11T15:00:00Z");

function fila(datos: Partial<EjecucionBot>): EjecucionBot {
  return {
    iniciado_en: "2026-12-11T14:00:00Z",
    terminado_en: "2026-12-11T14:02:00Z",
    nuevas: 0,
    fuentes_ok: 1,
    fuentes_fallidas: 0,
    ...datos,
  };
}

describe("resumen del bot", () => {
  it("suma las filas de la búsqueda más reciente", () => {
    const resumen = resumirEjecuciones(
      [
        fila({ iniciado_en: "2026-12-11T14:00:00Z", nuevas: 3 }),
        fila({ iniciado_en: "2026-12-11T14:00:30Z", nuevas: 8 }),
        fila({ iniciado_en: "2026-12-10T10:00:00Z", nuevas: 50 }),
      ],
      AHORA,
    );
    expect(resumen.nuevas).toBe(11);
    expect(resumen.fuentesOk).toBe(2);
    expect(resumen.ultimaTerminada).toBe("2026-12-11T14:02:00Z");
  });

  it("detecta una búsqueda en curso y no deja pedir otra", () => {
    const resumen = resumirEjecuciones(
      [fila({ iniciado_en: "2026-12-11T14:50:00Z", terminado_en: null })],
      AHORA,
    );
    expect(resumen.enCurso).toBe(true);
    expect(resumen.puedeActualizar).toBe(false);
  });

  it("espera antes de permitir otra búsqueda pedida desde la web", () => {
    const reciente = resumirEjecuciones(
      [fila({ iniciado_en: "2026-12-11T14:55:00Z" })],
      AHORA,
    );
    expect(reciente.puedeActualizar).toBe(false);
    const antigua = resumirEjecuciones(
      [fila({ iniciado_en: "2026-12-11T13:00:00Z" })],
      AHORA,
    );
    expect(antigua.puedeActualizar).toBe(true);
  });

  it("sin registros, se puede pedir la primera búsqueda", () => {
    const resumen = resumirEjecuciones([], AHORA);
    expect(resumen.ultimaTerminada).toBeNull();
    expect(resumen.puedeActualizar).toBe(true);
  });
});

describe("tiempo relativo", () => {
  it("expresa minutos, horas y días en español", () => {
    expect(tiempoRelativo("2026-12-11T14:30:00Z", AHORA)).toMatch(/30 minutos/);
    expect(tiempoRelativo("2026-12-11T12:00:00Z", AHORA)).toMatch(/3 horas/);
    expect(tiempoRelativo("2026-12-08T15:00:00Z", AHORA)).toMatch(/3 días/);
  });
});
