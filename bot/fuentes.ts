// Fuentes activas del bot. Cada una tiene su propio lector en bot/fuentes/.
// Instagram, Facebook y TikTok quedan fuera por política (ver docs/05-seguridad.md).
// clob.app queda fuera: sus eventos se cargan con un script y no hay un dato público que leer.
// welcu.com y ahotu.com quedan fuera: robots.txt prohíbe el sitio (welcu) o responde 403 (ahotu).
import type { DatosCarrera } from "../src/schemas/carrera";
import { CORRE_CL, descubrirCorreCl } from "./fuentes/corre-cl";
import { CRONOSCHILE, descubrirCronos } from "./fuentes/cronoschile";
import { RUNNING_LIFE, descubrirRunningLife } from "./fuentes/running-life";

export type Fuente = {
  nombre: string;
  url: string;
  descubrir: (hoy: string) => Promise<DatosCarrera[]>;
};

export const FUENTES: Fuente[] = [
  { ...CORRE_CL, descubrir: descubrirCorreCl },
  { ...RUNNING_LIFE, descubrir: descubrirRunningLife },
  { ...CRONOSCHILE, descubrir: descubrirCronos },
];

export function hostsPermitidos(): string[] {
  return FUENTES.map((fuente) => new URL(fuente.url).hostname);
}
