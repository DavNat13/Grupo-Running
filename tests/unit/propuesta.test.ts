import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { valoresDesde } from "../../src/domain/propuesta";
import {
  esquemaPropuesta,
  esquemaTextoPegado,
  LIMITE_TEXTO,
} from "../../src/schemas/propuesta";
import { extraerCarrera, interpretarRespuesta } from "../../src/server/ia";

function respuestaDeModelo(contenido: string) {
  return { choices: [{ message: { content: contenido } }] };
}

describe("texto pegado", () => {
  it("rechaza textos demasiado cortos", () => {
    expect(esquemaTextoPegado.safeParse("corto").success).toBe(false);
  });

  it("rechaza textos por encima del límite", () => {
    expect(
      esquemaTextoPegado.safeParse("a".repeat(LIMITE_TEXTO + 1)).success,
    ).toBe(false);
  });

  it("acepta un texto razonable y recorta los espacios", () => {
    const resultado = esquemaTextoPegado.safeParse(
      "   Carrera 10K en el parque, sábado 14 de febrero.   ",
    );
    expect(resultado.success && resultado.data.startsWith("Carrera")).toBe(
      true,
    );
  });
});

describe("interpretación de la respuesta del modelo", () => {
  it("acepta un JSON con los campos y convierte los nulos en vacíos", () => {
    const contenido = JSON.stringify({
      nombre: "Trail Pangal",
      edicion: null,
      distancia: "21K",
      fecha: "2027-02-07",
      hora: null,
      lugar: "Carelmapu",
      costo_tipo: "paga",
      monto: null,
      link: "https://corre.cl",
      fuente: "corre.cl",
      notas: null,
    });
    const resultado = interpretarRespuesta(respuestaDeModelo(contenido));
    expect(resultado.ok).toBe(true);
    if (resultado.ok) {
      expect(resultado.propuesta.edicion).toBe("");
      expect(resultado.propuesta.nombre).toBe("Trail Pangal");
    }
  });

  it("rechaza una respuesta que no es JSON", () => {
    expect(interpretarRespuesta(respuestaDeModelo("esto no es json"))).toEqual({
      ok: false,
      motivo: "respuesta-invalida",
    });
  });

  it("rechaza campos con tipos inesperados", () => {
    const contenido = JSON.stringify({ nombre: 12345 });
    expect(interpretarRespuesta(respuestaDeModelo(contenido)).ok).toBe(false);
  });

  it("rechaza una respuesta sin contenido", () => {
    expect(interpretarRespuesta({})).toEqual({
      ok: false,
      motivo: "respuesta-invalida",
    });
  });

  it("no acepta más campos que los esperados como datos de formulario", () => {
    const resultado = esquemaPropuesta.safeParse({
      nombre: "x",
      clave_secreta: "no debe pasar",
    });
    expect(resultado.success).toBe(true);
    if (resultado.success)
      expect("clave_secreta" in resultado.data).toBe(false);
  });
});

describe("valores para el formulario", () => {
  it("solo deja pasar costo gratis o paga", () => {
    const base = esquemaPropuesta.parse({ costo_tipo: "Gratis" });
    expect(valoresDesde(base).costo_tipo).toBe("gratis");
    expect(
      valoresDesde(esquemaPropuesta.parse({ costo_tipo: "barato" })).costo_tipo,
    ).toBe("");
  });
});

describe("extracción con el modelo", () => {
  const CLAVE_ORIGINAL = process.env.DEEPSEEK_API_KEY;

  beforeEach(() => {
    process.env.DEEPSEEK_API_KEY = "clave-de-prueba";
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    if (CLAVE_ORIGINAL === undefined) delete process.env.DEEPSEEK_API_KEY;
    else process.env.DEEPSEEK_API_KEY = CLAVE_ORIGINAL;
  });

  it("queda desactivada si no hay clave", async () => {
    delete process.env.DEEPSEEK_API_KEY;
    expect(
      await extraerCarrera("texto suficientemente largo de prueba"),
    ).toEqual({
      ok: false,
      motivo: "desactivada",
    });
  });

  it("informa fallo si la red no responde, sin propagar el error", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("red caída")));
    expect(
      await extraerCarrera("texto suficientemente largo de prueba"),
    ).toEqual({
      ok: false,
      motivo: "fallo",
    });
  });

  it("envía solo el texto del usuario y la clave en el encabezado", async () => {
    const espia = vi
      .fn()
      .mockResolvedValue(
        new Response(
          JSON.stringify(
            respuestaDeModelo(JSON.stringify({ nombre: "Ulmos" })),
          ),
          { status: 200 },
        ),
      );
    vi.stubGlobal("fetch", espia);
    await extraerCarrera("texto de prueba de la publicación");

    const [, opciones] = espia.mock.calls[0] as [string, RequestInit];
    const cuerpo = JSON.parse(String(opciones.body)) as {
      messages: { role: string; content: string }[];
    };
    expect(cuerpo.messages.at(-1)?.content).toBe(
      "texto de prueba de la publicación",
    );
    expect((opciones.headers as Record<string, string>).Authorization).toBe(
      "Bearer clave-de-prueba",
    );
  });
});
