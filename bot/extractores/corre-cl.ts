import { esquemaCarrera, type DatosCarrera } from "../../src/schemas/carrera";
import { htmlATexto } from "../rastreo";

// Lector propio para corre.cl. No usa modelo de IA: la estructura de sus páginas de evento
// (título en <h1>, fecha en español, "Edición: N") es estable y se valida al final.
const MESES: Record<string, number> = {
  enero: 1,
  febrero: 2,
  marzo: 3,
  abril: 4,
  mayo: 5,
  junio: 6,
  julio: 7,
  agosto: 8,
  septiembre: 9,
  octubre: 10,
  noviembre: 11,
  diciembre: 12,
};

// Palabras que indican que el evento está en la región de Los Lagos.
const REGION_LOS_LAGOS =
  /Puerto Montt|Los Lagos|Llanquihue|Osorno|Chiloé|Castro|Ancud|Frutillar|Puerto Varas|Calbuco|Maullín|Los Muermos|Carelmapu|Hualaihué|Fresia|Puerto Octay|Purranque|Puyehue/i;

const PATRON_FECHA =
  /(lunes|martes|miércoles|jueves|viernes|sábado|domingo)\s+(\d{1,2})\s+de\s+([a-záéíóú]+)\s+(\d{4})/i;

// Marcadores que cierran el bloque de lugar, según la estructura de la página.
const CIERRES_LUGAR = [
  "Mapas",
  "Inscripciones",
  "Resumen",
  "Google Calendar",
  "Compartir",
  "Programa:",
  "Inicio del evento",
];

export const MAX_EVENTOS = 200;

// Hora de salida, por ejemplo "Programa: 07:00 hrs.". Va dentro del texto del evento.
const PATRON_HORA = /Programa:\s*(\d{1,2}):(\d{2})\s*hrs/i;

// Identificadores de evento enlazados desde la portada, sin repetir.
export function idsDeEventos(html: string): string[] {
  const ids = [...html.matchAll(/\/evento\/(\d+)/g)].map(
    (coincidencia) => coincidencia[1] ?? "",
  );
  return [...new Set(ids.filter((id) => id !== ""))].slice(0, MAX_EVENTOS);
}

function tituloDe(html: string): string {
  const coincidencia = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  return coincidencia ? htmlATexto(coincidencia[1] ?? "").trim() : "";
}

// "2027-02-14" a partir de "domingo 14 de febrero 2027". Devuelve null si la fecha no es válida.
function fechaIso(coincidencia: RegExpMatchArray): string | null {
  const mes = MESES[(coincidencia[3] ?? "").toLowerCase()];
  if (mes === undefined) return null;
  const dia = Number(coincidencia[2]);
  const anio = Number(coincidencia[4]);
  const fecha = new Date(Date.UTC(anio, mes - 1, dia));
  if (fecha.getUTCDate() !== dia) return null;
  return `${anio}-${String(mes).padStart(2, "0")}-${String(dia).padStart(2, "0")}`;
}

function lugarDespuesDeFecha(texto: string, fin: number): string {
  const resto = texto.slice(fin);
  let corte = resto.length;
  for (const marcador of CIERRES_LUGAR) {
    const posicion = resto.indexOf(marcador);
    if (posicion !== -1 && posicion < corte) corte = posicion;
  }
  return resto.slice(0, corte).trim().slice(0, 150);
}

function distanciasDe(nombre: string): string {
  const distancias = [...nombre.matchAll(/\b(\d+(?:[.,]\d+)?)\s?K\b/gi)].map(
    (m) => `${m[1]}K`,
  );
  return distancias.length > 0
    ? [...new Set(distancias)].join(" · ")
    : "Por confirmar";
}

// Convierte una página de evento en una carrera. Devuelve null si no es válida, no es de la región o ya pasó.
export function parsearEvento(
  html: string,
  id: string,
  hoyIso: string,
): DatosCarrera | null {
  const texto = htmlATexto(html);
  const nombre = tituloDe(html);
  const fecha = PATRON_FECHA.exec(texto);
  if (nombre === "" || fecha === null) return null;

  const iso = fechaIso(fecha);
  if (iso === null || iso < hoyIso) return null;

  const lugar =
    lugarDespuesDeFecha(texto, (fecha.index ?? 0) + fecha[0].length) ||
    "Por confirmar";
  if (!REGION_LOS_LAGOS.test(lugar)) return null;

  const edicion = /Edición:\s*(\d{1,3})/i.exec(texto)?.[1];
  const horaEncontrada = PATRON_HORA.exec(texto);
  const hora = horaEncontrada
    ? `${(horaEncontrada[1] ?? "").padStart(2, "0")}:${horaEncontrada[2] ?? ""}`
    : undefined;
  const gratis = /\bgratis\b/i.test(texto);
  const conPrecio = /\$\s?\d/.test(texto);
  const costo = gratis ? "gratis" : conPrecio ? "paga" : "por_confirmar";

  const valida = esquemaCarrera.safeParse({
    nombre,
    edicion: edicion ? `Edición ${edicion}` : undefined,
    distancia: distanciasDe(nombre),
    fecha: iso,
    lugar,
    hora,
    costo_tipo: costo,
    monto: costo === "paga" ? "Consultar valores" : undefined,
    link: `https://corre.cl/evento/${id}`,
    fuente: "corre.cl",
  });
  return valida.success ? valida.data : null;
}
