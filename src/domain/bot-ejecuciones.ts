// Resumen del bot a partir de su registro de ejecuciones. Cada fuente deja su propia fila;
// las filas de una misma búsqueda empiezan casi a la vez y se agrupan por esa cercanía.

export type EjecucionBot = {
  iniciado_en: string;
  terminado_en: string | null;
  nuevas: number;
  fuentes_ok: number;
  fuentes_fallidas: number;
};

export type ResumenBot = {
  ultimoInicio: string | null;
  ultimaTerminada: string | null;
  nuevas: number;
  fuentesOk: number;
  fuentesFallidas: number;
  enCurso: boolean;
  puedeActualizar: boolean;
};

const MINUTO = 60_000;
const VENTANA_BUSQUEDA_MS = 15 * MINUTO;
const VENTANA_EN_CURSO_MS = 20 * MINUTO;
// Tiempo mínimo entre dos búsquedas pedidas desde la web.
export const ESPERA_ACTUALIZAR_MS = 10 * MINUTO;

export function resumirEjecuciones(
  filas: EjecucionBot[],
  ahora: number,
): ResumenBot {
  const ordenadas = [...filas].sort(
    (a, b) => Date.parse(b.iniciado_en) - Date.parse(a.iniciado_en),
  );
  const ultima = ordenadas[0];
  const ultimoInicio = ultima ? Date.parse(ultima.iniciado_en) : null;

  const busqueda =
    ultimoInicio === null
      ? []
      : ordenadas.filter(
          (f) => ultimoInicio - Date.parse(f.iniciado_en) < VENTANA_BUSQUEDA_MS,
        );
  const terminadas = busqueda
    .map((f) => f.terminado_en)
    .filter((t): t is string => t !== null)
    .sort();

  const enCurso = ordenadas.some(
    (f) =>
      f.terminado_en === null &&
      ahora - Date.parse(f.iniciado_en) < VENTANA_EN_CURSO_MS,
  );
  const puedeActualizar =
    !enCurso &&
    (ultimoInicio === null || ahora - ultimoInicio > ESPERA_ACTUALIZAR_MS);

  return {
    ultimoInicio: ultima ? ultima.iniciado_en : null,
    ultimaTerminada: terminadas.at(-1) ?? null,
    nuevas: busqueda.reduce((total, f) => total + f.nuevas, 0),
    fuentesOk: busqueda.reduce((total, f) => total + f.fuentes_ok, 0),
    fuentesFallidas: busqueda.reduce(
      (total, f) => total + f.fuentes_fallidas,
      0,
    ),
    enCurso,
    puedeActualizar,
  };
}

// "hace 2 horas", "hace 5 minutos", "ayer": tiempo relativo en español de Chile.
export function tiempoRelativo(iso: string, ahora: number): string {
  const formato = new Intl.RelativeTimeFormat("es-CL", { numeric: "auto" });
  const minutos = Math.round((Date.parse(iso) - ahora) / MINUTO);
  if (Math.abs(minutos) < 60) return formato.format(minutos, "minute");
  const horas = Math.round(minutos / 60);
  if (Math.abs(horas) < 48) return formato.format(horas, "hour");
  return formato.format(Math.round(horas / 24), "day");
}
