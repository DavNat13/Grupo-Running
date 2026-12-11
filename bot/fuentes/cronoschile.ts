// Bot de cronoschile.cl: la portada enlaza cada evento; cada evento trae datos JSON-LD con fecha y lugar.
import type { DatosCarrera } from "../../src/schemas/carrera";
import {
  PAUSA_MS,
  bloquesJsonLd,
  convertirEvento,
  eventosDeJsonLd,
  pausa,
} from "../comun";
import { htmlATexto, leerPaginaPublica } from "../rastreo";

export const CRONOSCHILE = {
  nombre: "cronoschile.cl",
  url: "https://www.cronoschile.cl/",
} as const;

const MAXIMO_EVENTOS = 80;

// Enlaces únicos a eventos, siempre por el dominio www (el único permitido).
export function enlacesDeEventos(html: string): string[] {
  const ids = [...html.matchAll(/evento\.php\?e=([0-9a-f]{32})/gi)].map(
    (m) => m[1] ?? "",
  );
  const unicos = [...new Set(ids.filter((id) => id !== ""))];
  return unicos
    .slice(0, MAXIMO_EVENTOS)
    .map((id) => `https://www.cronoschile.cl/eventos/evento.php?e=${id}`);
}

// Carrera a partir de la página de un evento. Null si no tiene datos válidos o no es de la región.
export function carreraDeCronos(
  html: string,
  url: string,
  hoy: string,
): DatosCarrera | null {
  const evento = eventosDeJsonLd(bloquesJsonLd(html))[0];
  if (!evento) return null;
  return convertirEvento(
    evento,
    hoy,
    CRONOSCHILE.nombre,
    url,
    htmlATexto(html),
  );
}

export async function descubrirCronos(hoy: string): Promise<DatosCarrera[]> {
  const host = new URL(CRONOSCHILE.url).hostname;
  const portada = await leerPaginaPublica(CRONOSCHILE.url, [host]);
  if (!portada.ok) throw new Error(`portada omitida: ${portada.motivo}`);

  const carreras: DatosCarrera[] = [];
  for (const url of enlacesDeEventos(portada.html)) {
    await pausa(PAUSA_MS);
    const lectura = await leerPaginaPublica(url, [host]);
    if (!lectura.ok) continue;
    const carrera = carreraDeCronos(lectura.html, url, hoy);
    if (carrera) carreras.push(carrera);
  }
  return carreras;
}
