// Bot de corre.cl: lee la portada, abre cada evento y devuelve las carreras de la región.
import type { DatosCarrera } from "../../src/schemas/carrera";
import { PAUSA_MS, pausa } from "../comun";
import { idsDeEventos, parsearEvento } from "../extractores/corre-cl";
import { leerPaginaPublica } from "../rastreo";

export const CORRE_CL = {
  nombre: "corre.cl",
  url: "https://corre.cl/",
} as const;

export async function descubrirCorreCl(hoy: string): Promise<DatosCarrera[]> {
  const host = new URL(CORRE_CL.url).hostname;
  const portada = await leerPaginaPublica(CORRE_CL.url, [host]);
  if (!portada.ok) throw new Error(`portada omitida: ${portada.motivo}`);

  const carreras: DatosCarrera[] = [];
  for (const id of idsDeEventos(portada.html)) {
    await pausa(PAUSA_MS);
    const lectura = await leerPaginaPublica(`https://corre.cl/evento/${id}`, [
      host,
    ]);
    if (!lectura.ok) continue;
    const carrera = parsearEvento(lectura.html, id, hoy);
    if (carrera) carreras.push(carrera);
  }
  return carreras;
}
