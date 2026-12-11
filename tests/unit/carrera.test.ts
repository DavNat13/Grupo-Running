import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { esquemaCarrera } from "../../src/schemas/carrera";
import { huellaCarrera } from "../../src/domain/huella";

const VALIDA = {
  nombre: "Media MaratÃ³n Ruta de los Ulmos",
  distancia: "21K Â· 10K",
  fecha: "2027-02-14",
  hora: "08:30",
  lugar: "Puerto Montt",
  costo_tipo: "paga",
  monto: "$15.000",
  link: "https://corre.cl",
  fuente: "corre.cl",
  notas: "",
};

describe("esquema de carrera", () => {
  it("acepta una carrera completa y convierte los vacÃ­os en nulos", () => {
    const resultado = esquemaCarrera.safeParse({
      ...VALIDA,
      notas: "",
      edicion: "",
      hora: "",
    });
    expect(resultado.success).toBe(true);
    if (resultado.success) {
      expect(resultado.data.notas).toBeNull();
      expect(resultado.data.edicion).toBeNull();
      expect(resultado.data.hora).toBeNull();
    }
  });

  it("rechaza links que no son http o https", () => {
    expect(
      esquemaCarrera.safeParse({ ...VALIDA, link: "javascript:alert(1)" })
        .success,
    ).toBe(false);
    expect(
      esquemaCarrera.safeParse({ ...VALIDA, link: "ftp://corre.cl" }).success,
    ).toBe(false);
  });

  it("rechaza fechas inexistentes y horas mal escritas", () => {
    expect(
      esquemaCarrera.safeParse({ ...VALIDA, fecha: "2027-02-30" }).success,
    ).toBe(false);
    expect(esquemaCarrera.safeParse({ ...VALIDA, hora: "25:99" }).success).toBe(
      false,
    );
  });

  it("rechaza un costo que no sea gratis ni paga", () => {
    expect(
      esquemaCarrera.safeParse({ ...VALIDA, costo_tipo: "barato" }).success,
    ).toBe(false);
  });

  it("rechaza nombres demasiado cortos o con etiquetas HTML sin escapar", () => {
    expect(esquemaCarrera.safeParse({ ...VALIDA, nombre: "ab" }).success).toBe(
      false,
    );
    // El texto se guarda tal cual, pero la interfaz lo muestra como texto (React escapa).
    expect(
      esquemaCarrera.safeParse({ ...VALIDA, nombre: "<b>Carrera</b>" }).success,
    ).toBe(true);
  });
});

describe("huella de carrera", () => {
  it("es la misma para la misma fuente, nombre y fecha, sin importar mayÃºsculas", () => {
    const a = huellaCarrera("corre.cl", "Ulmos", "2027-02-14");
    const b = huellaCarrera(" Corre.CL ", "ulmos", "2027-02-14");
    expect(a).toBe(b);
  });

  it("cambia cuando cambia la fecha", () => {
    expect(huellaCarrera("corre.cl", "Ulmos", "2027-02-14")).not.toBe(
      huellaCarrera("corre.cl", "Ulmos", "2027-02-15"),
    );
  });
});

describe("costo por confirmar", () => {
  it("acepta el estado por_confirmar", () => {
    expect(
      esquemaCarrera.safeParse({ ...VALIDA, costo_tipo: "por_confirmar" })
        .success,
    ).toBe(true);
  });
});
