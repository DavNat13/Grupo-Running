import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { hostsPermitidos, FUENTES } from "../../bot/fuentes";
import { htmlATexto } from "../../bot/rastreo";
import { rutaPermitida } from "../../bot/robots";
import { validarCarreras } from "../../bot/modelo";

describe("robots.txt", () => {
  it("permite todo cuando no hay reglas para el bot", () => {
    expect(rutaPermitida("", "/calendario")).toBe(true);
  });

  it("bloquea una ruta prohibida para el comodín", () => {
    const robots = "User-agent: *\nDisallow: /privado/";
    expect(rutaPermitida(robots, "/privado/datos")).toBe(false);
    expect(rutaPermitida(robots, "/carreras")).toBe(true);
  });

  it("prefiere las reglas específicas del bot sobre el comodín", () => {
    const robots =
      "User-agent: *\nDisallow: /\n\nUser-agent: GrupoRunningBot\nAllow: /";
    expect(rutaPermitida(robots, "/carreras")).toBe(true);
  });

  it("ignora comentarios y líneas sin dos puntos", () => {
    const robots =
      "# comentario\nUser-agent: *\nDisallow: /x # nota\nlinea sin formato";
    expect(rutaPermitida(robots, "/x/y")).toBe(false);
  });

  it("gana la regla de prefijo más larga", () => {
    const robots =
      "User-agent: *\nDisallow: /carreras\nAllow: /carreras/publicas";
    expect(rutaPermitida(robots, "/carreras/publicas/2027")).toBe(true);
    expect(rutaPermitida(robots, "/carreras/privadas")).toBe(false);
  });
});

describe("texto público", () => {
  it("quita scripts, estilos y etiquetas, y conserva el texto", () => {
    const html =
      "<html><script>alert(1)</script><style>p{}</style><p>Carrera&nbsp;10K</p></html>";
    expect(htmlATexto(html)).toBe("Carrera 10K");
  });

  it("no deja pasar etiquetas HTML como texto utilizable", () => {
    expect(htmlATexto("<img src=x onerror=alert(1)>hola")).toBe("hola");
  });
});

describe("validación de carreras propuestas", () => {
  it("guarda las carreras válidas y descarta las mal formadas sin perder las demás", () => {
    const datos = {
      carreras: [
        {
          nombre: "Corrida Puerto Montt 21K",
          distancia: "21K",
          fecha: "2027-03-20",
          lugar: "Puerto Montt",
          costo_tipo: "paga",
          monto: null,
          link: "https://corre.cl/evento",
        },
        { nombre: "x", fecha: "fecha-mala" },
      ],
    };
    const resultado = validarCarreras(datos, "corre.cl");
    expect(resultado.carreras).toHaveLength(1);
    expect(resultado.descartadas).toBe(1);
    expect(resultado.carreras[0]?.fuente).toBe("corre.cl");
  });

  it("descarta un link que no es http o https", () => {
    const datos = {
      carreras: [
        {
          nombre: "Carrera falsa",
          distancia: "5K",
          fecha: "2027-03-20",
          lugar: "Puerto Montt",
          costo_tipo: "gratis",
          link: "javascript:alert(1)",
        },
      ],
    };
    expect(validarCarreras(datos, "corre.cl").carreras).toHaveLength(0);
  });

  it("ignora una respuesta sin lista de carreras", () => {
    expect(validarCarreras({ otra: true }, "corre.cl")).toEqual({
      carreras: [],
      descartadas: 0,
    });
  });
});

describe("fuentes del bot", () => {
  it("usan solo HTTPS y no incluyen redes sociales", () => {
    for (const fuente of FUENTES) {
      expect(fuente.url.startsWith("https://")).toBe(true);
      expect(/instagram|facebook|tiktok/i.test(fuente.url)).toBe(false);
    }
    expect(hostsPermitidos()).toContain("corre.cl");
  });
});
