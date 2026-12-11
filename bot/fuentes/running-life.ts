// Bot de running.life: su calendario de Chile trae los eventos en datos estructurados (ItemList).
import type { DatosCarrera } from "../../src/schemas/carrera";
import { bloquesJsonLd, convertirEvento, eventosDeJsonLd } from "../comun";
import { leerPaginaPublica } from "../rastreo";

export const RUNNING_LIFE = {
  nombre: "running.life",
  url: "https://running.life/running-calendar/chile",
} as const;

// Carreras de la región a partir del HTML del calendario. Función pura: no hace peticiones.
export function carrerasDeRunningLife(
  html: string,
  hoy: string,
): DatosCarrera[] {
  return eventosDeJsonLd(bloquesJsonLd(html)).flatMap((evento) => {
    const carrera = convertirEvento(
      evento,
      hoy,
      RUNNING_LIFE.nombre,
      RUNNING_LIFE.url,
      "",
    );
    return carrera ? [carrera] : [];
  });
}

export async function descubrirRunningLife(
  hoy: string,
): Promise<DatosCarrera[]> {
  const host = new URL(RUNNING_LIFE.url).hostname;
  const lectura = await leerPaginaPublica(RUNNING_LIFE.url, [host]);
  if (!lectura.ok) throw new Error(`calendario omitido: ${lectura.motivo}`);
  return carrerasDeRunningLife(lectura.html, hoy);
}
