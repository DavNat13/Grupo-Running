// Novedades de la aplicación: carreras que se aprobaron o que esperan revisión.
export type Novedad = {
  id: string;
  nombre: string;
  fecha: string;
  lugar: string;
  estado: "aprobada" | "pendiente";
  actualizado_en: string;
};

export const DIAS_NOVEDADES = 30;

// Una novedad es nueva si ocurrió después de la última vez que se abrió el panel.
// Sin registro previo, cuentan las de los últimos siete días para no mostrar todo de golpe.
export function esNueva(
  cuando: string,
  ultimaVista: string | null,
  ahora: number = Date.now(),
): boolean {
  const instante = Date.parse(cuando);
  if (Number.isNaN(instante)) return false;
  if (ultimaVista === null) return ahora - instante <= 7 * 24 * 60 * 60 * 1000;
  return instante > Date.parse(ultimaVista);
}

export function textoEstado(estado: Novedad["estado"]): string {
  return estado === "aprobada" ? "Carrera aprobada" : "Esperando revisión";
}

// Ciudades de la zona que el grupo puede elegir para sus notificaciones.
export const CIUDADES = [
  "Puerto Montt",
  "Puerto Varas",
  "Frutillar",
  "Osorno",
  "Castro",
  "Ancud",
  "Calbuco",
  "Maullín",
  "Los Muermos",
  "Carelmapu",
] as const;

export type Ciudad = (typeof CIUDADES)[number];

// Ciudad de una carrera a partir de su lugar. Si no coincide con la lista, devuelve null.
export function ciudadDe(lugar: string): Ciudad | null {
  const normal = lugar.toLowerCase();
  return (
    CIUDADES.find((ciudad) => normal.includes(ciudad.toLowerCase())) ?? null
  );
}

// Una novedad se muestra si su ciudad está entre las elegidas. Sin ciudades elegidas, se muestran todas.
export function coincideCiudades(
  lugar: string,
  elegidas: readonly string[],
): boolean {
  if (elegidas.length === 0) return true;
  const ciudad = ciudadDe(lugar);
  return ciudad !== null && elegidas.includes(ciudad);
}

// Social run: carreras cuyo nombre o descripción lo indican.
export function esSocialRun(texto: string): boolean {
  return /\bsocial[\s-]*run\b/i.test(texto);
}
