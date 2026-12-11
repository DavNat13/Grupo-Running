// Novedades de la aplicación: carreras que se aprobaron o que esperan revisión.
export type Novedad = {
  id: string;
  nombre: string;
  fecha: string;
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
