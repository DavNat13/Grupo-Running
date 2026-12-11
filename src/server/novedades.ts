import "server-only";
import { CIUDADES, ciudadDe, type Novedad } from "@/domain/novedades";
import { lugaresFuturos, novedadesDesde } from "@/server/carreras";

export type DatosNovedades = {
  novedades: Novedad[];
  conteoCiudades: Record<string, number>;
};

// Novedades recientes y carreras futuras por ciudad, para el panel del encabezado.
// Las dos consultas corren a la vez.
export async function cargarNovedades(
  hoyIso: string,
  desdeIso: string,
): Promise<DatosNovedades> {
  const [novedades, lugares] = await Promise.all([
    novedadesDesde(desdeIso),
    lugaresFuturos(hoyIso),
  ]);

  const conteoCiudades: Record<string, number> = Object.fromEntries(
    CIUDADES.map((ciudad) => [ciudad, 0]),
  );
  for (const { lugar } of lugares) {
    const ciudad = ciudadDe(lugar);
    if (ciudad) conteoCiudades[ciudad] = (conteoCiudades[ciudad] ?? 0) + 1;
  }
  return { novedades, conteoCiudades };
}
