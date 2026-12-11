import { describe, expect, it } from "vitest";

import { carrerasDeRunningLife } from "../../bot/fuentes/running-life";
import {
  carreraDeCronos,
  enlacesDeEventos,
} from "../../bot/fuentes/cronoschile";
import { claveNombre, costoDeTexto, horaDeTexto } from "../../bot/comun";

const HOY = "2026-12-11";

function calendario(eventos: unknown[]): string {
  const datos = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: eventos.map((item, posicion) => ({
      "@type": "ListItem",
      position: posicion + 1,
      item,
    })),
  };
  return `<html><head><script type="application/ld+json">${JSON.stringify(datos)}</script></head><body></body></html>`;
}

describe("costo de las carreras", () => {
  it("marca paga cuando la página muestra un precio mayor que cero", () => {
    expect(costoDeTexto("Inscripción $ 10000")).toEqual({
      costo_tipo: "paga",
      monto: "Consultar valores",
    });
    expect(costoDeTexto("Valor $10.000")).toEqual({
      costo_tipo: "paga",
      monto: "Consultar valores",
    });
  });

  it("marca gratis solo si la página lo dice y no muestra precio", () => {
    expect(costoDeTexto("Carrera gratis para todos")).toEqual({
      costo_tipo: "gratis",
    });
    expect(costoDeTexto("Gratis, inscripción $ 0 y $ 5000")).toEqual({
      costo_tipo: "paga",
      monto: "Consultar valores",
    });
  });

  it("deja por confirmar cuando no hay información de costo", () => {
    expect(costoDeTexto("Puerto Montt 10K")).toEqual({
      costo_tipo: "por_confirmar",
    });
  });
});

describe("hora de las carreras", () => {
  it("lee la hora de salida del texto", () => {
    expect(horaDeTexto("Programa: 7:00 hrs. Inicio")).toBe("07:00");
    expect(horaDeTexto("sin hora")).toBeUndefined();
  });
});

describe("clave de nombre para detectar duplicados entre fuentes", () => {
  it("ignora tildes, mayúsculas y signos", () => {
    expect(claveNombre("Corrida Solidaria 5K!")).toBe(
      claveNombre("corrida  SOLIDARIA 5k"),
    );
    expect(claveNombre("Maratón Ñuble")).toBe("maraton nuble");
  });
});

describe("running.life", () => {
  it("toma solo eventos de la región de Los Lagos y futuros", () => {
    const html = calendario([
      {
        "@type": "SportsEvent",
        name: "Trail Puerto Montt",
        url: "https://running.life/en/event/trail-puerto-montt",
        startDate: "2027-01-10",
        description: "You can run 10 kilometers.",
        location: {
          "@type": "Place",
          name: "Puerto Montt",
          address: {
            addressLocality: "Puerto Montt",
            addressRegion: "Los Lagos",
          },
        },
      },
      {
        "@type": "SportsEvent",
        name: "Caminata Cholchol",
        url: "https://running.life/en/event/cholchol",
        startDate: "2027-01-11",
        location: {
          "@type": "Place",
          address: { addressLocality: "Cholchol", addressRegion: "Araucanía" },
        },
      },
      {
        "@type": "SportsEvent",
        name: "Corrida pasada",
        url: "https://running.life/en/event/pasada",
        startDate: "2026-12-01",
        location: {
          "@type": "Place",
          address: { addressLocality: "Osorno", addressRegion: "Los Lagos" },
        },
      },
    ]);
    const carreras = carrerasDeRunningLife(html, HOY);
    expect(carreras).toHaveLength(1);
    expect(carreras[0]?.nombre).toBe("Trail Puerto Montt");
    expect(carreras[0]?.fecha).toBe("2027-01-10");
    expect(carreras[0]?.lugar).toBe("Puerto Montt");
    expect(carreras[0]?.distancia).toBe("10K");
    expect(carreras[0]?.fuente).toBe("running.life");
    expect(carreras[0]?.costo_tipo).toBe("por_confirmar");
  });
});

describe("cronoschile", () => {
  it("convierte la página de un evento en carrera con costo y región", () => {
    const evento = {
      "@context": "https://schema.org",
      "@type": "Event",
      name: "MEDIO MARATÓN PUERTO OCTAY 2027",
      startDate: "2027-03-07",
      location: {
        "@type": "Place",
        name: "Puerto Octay",
        address: {
          addressLocality: "Puerto Octay",
          addressRegion: "Los Lagos",
        },
      },
    };
    const html = `<html><script type="application/ld+json">${JSON.stringify(evento)}</script><body>Inscripción $ 10000</body></html>`;
    const url =
      "https://www.cronoschile.cl/eventos/evento.php?e=8f5c9a09b955a2eab184b1e4b47638b5";
    const carrera = carreraDeCronos(html, url, HOY);
    expect(carrera?.nombre).toBe("MEDIO MARATÓN PUERTO OCTAY 2027");
    expect(carrera?.lugar).toBe("Puerto Octay");
    expect(carrera?.costo_tipo).toBe("paga");
    expect(carrera?.link).toBe(url);
    expect(carrera?.fuente).toBe("cronoschile.cl");
  });

  it("no guarda eventos de otra región", () => {
    const evento = {
      "@type": "Event",
      name: "Corrida Santiago",
      startDate: "2027-03-07",
      location: {
        "@type": "Place",
        address: {
          addressLocality: "Santiago",
          addressRegion: "Metropolitana",
        },
      },
    };
    const html = `<script type="application/ld+json">${JSON.stringify(evento)}</script>`;
    expect(
      carreraDeCronos(html, "https://www.cronoschile.cl/x", HOY),
    ).toBeNull();
  });

  it("junta los enlaces a eventos sin repetir y con el dominio www", () => {
    const html =
      '<a href="https://cronoschile.cl/eventos/evento.php?e=0123456789abcdef0123456789abcdef">a</a>' +
      '<a href="https://www.cronoschile.cl/eventos/evento.php?e=0123456789abcdef0123456789abcdef">b</a>';
    expect(enlacesDeEventos(html)).toEqual([
      "https://www.cronoschile.cl/eventos/evento.php?e=0123456789abcdef0123456789abcdef",
    ]);
  });
});
