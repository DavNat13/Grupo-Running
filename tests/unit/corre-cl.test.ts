import { describe, expect, it } from "vitest";

import { idsDeEventos, parsearEvento } from "../../bot/extractores/corre-cl";

const HOY = "2026-12-11";

function pagina(
  titulo: string,
  fechaTexto: string,
  lugar: string,
  extra = "",
): string {
  return `<html><body><h1>${titulo}</h1><div>Compartir</div><div>${fechaTexto} ${lugar} Mapas temporalmente no disponibles Inscripciones: ${extra}</div><div>Edición: 3</div><div>Resumen</div></body></html>`;
}

describe("portada de corre.cl", () => {
  it("extrae los identificadores de evento sin repetir", () => {
    const html =
      '<a href="/evento/12020">a</a><a href="/evento/12020">b</a><a href="/evento/11893">c</a>';
    expect(idsDeEventos(html)).toEqual(["12020", "11893"]);
  });
});

describe("página de evento", () => {
  it("convierte un evento de la región con fecha futura en una carrera", () => {
    const html = pagina(
      "Newen Trail Kallfuko",
      "Domingo 13 de diciembre 2026",
      "Puerto Montt Cerro Tepual",
    );
    const carrera = parsearEvento(html, "12247", HOY);
    expect(carrera).not.toBeNull();
    expect(carrera?.nombre).toBe("Newen Trail Kallfuko");
    expect(carrera?.fecha).toBe("2026-12-13");
    expect(carrera?.lugar).toContain("Puerto Montt");
    expect(carrera?.edicion).toBe("Edición 3");
    expect(carrera?.fuente).toBe("corre.cl");
    expect(carrera?.link).toBe("https://corre.cl/evento/12247");
    expect(carrera?.costo_tipo).toBe("por_confirmar");
  });

  it("marca paga cuando la página muestra un precio", () => {
    const html = pagina(
      "Newen Trail Kallfuko",
      "Domingo 13 de diciembre 2026",
      "Puerto Montt Cerro Tepual",
      "$15.000",
    );
    const carrera = parsearEvento(html, "12247", HOY);
    expect(carrera?.costo_tipo).toBe("paga");
    expect(carrera?.monto).toBe("Consultar valores");
  });

  it("lee la hora del programa y deja el lugar sin el texto del programa", () => {
    const html = pagina(
      "Newen Trail Kallfuko",
      "Domingo 13 de diciembre 2026",
      "Puerto Montt Cerro Tepual Programa: 07:00 hrs. Inicio del evento 2, 6 km",
    );
    const carrera = parsearEvento(html, "12247", HOY);
    expect(carrera?.hora).toBe("07:00");
    expect(carrera?.lugar).toBe("Puerto Montt Cerro Tepual");
  });

  it("descarta eventos fuera de la región de Los Lagos", () => {
    const html = pagina(
      "Sky Race Ojos del Salado",
      "Lunes 7 de diciembre 2026",
      "Copiapó Volcán Ojos del Salado",
    );
    expect(parsearEvento(html, "12020", HOY)).toBeNull();
  });

  it("descarta eventos cuya fecha ya pasó", () => {
    const html = pagina(
      "Corrida pasada",
      "Sábado 5 de diciembre 2026",
      "Puerto Montt",
    );
    expect(parsearEvento(html, "1", HOY)).toBeNull();
  });

  it("descarta fechas que no existen", () => {
    const html = pagina(
      "Corrida rara",
      "Lunes 30 de febrero 2027",
      "Puerto Montt",
    );
    expect(parsearEvento(html, "2", HOY)).toBeNull();
  });

  it("descarta páginas sin título", () => {
    const html =
      "<html><body>Domingo 13 de diciembre 2026 Puerto Montt</body></html>";
    expect(parsearEvento(html, "3", HOY)).toBeNull();
  });

  it("toma las distancias del nombre y marca gratis cuando corresponde", () => {
    const html = pagina(
      "Corrida Familiar 5K y 10K gratis",
      "Domingo 20 de diciembre 2026",
      "Osorno Parque",
    );
    const carrera = parsearEvento(html, "4", HOY);
    expect(carrera?.distancia).toBe("5K · 10K");
    expect(carrera?.costo_tipo).toBe("gratis");
  });
});
