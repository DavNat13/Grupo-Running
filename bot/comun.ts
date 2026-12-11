// Reglas que comparten todas las fuentes del bot: datos estructurados, costo, región y duplicados.
import { esquemaCarrera, type DatosCarrera } from "../src/schemas/carrera";

export const PAUSA_MS = 1_100;

// Localidades y palabras de la región de Los Lagos.
export const REGION_LOS_LAGOS =
  /Puerto Montt|Los Lagos|Llanquihue|Osorno|Chiloé|Castro|Ancud|Frutillar|Puerto Varas|Calbuco|Maullín|Los Muermos|Carelmapu|Hualaihué|Fresia|Puerto Octay|Purranque|Puyehue/i;

export type Objeto = Record<string, unknown>;

export function pausa(ms: number): Promise<void> {
  return new Promise((resolver) => setTimeout(resolver, ms));
}

export function hoyIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export function esObjeto(valor: unknown): valor is Objeto {
  return typeof valor === "object" && valor !== null && !Array.isArray(valor);
}

export function texto(valor: unknown): string {
  return typeof valor === "string" ? valor.trim() : "";
}

export function enLosLagos(...textos: string[]): boolean {
  return REGION_LOS_LAGOS.test(textos.join(" "));
}

// Distancias del nombre, por ejemplo "Corrida 5K y 10K" -> "5K · 10K".
export function distanciasDe(nombre: string): string {
  const distancias = [...nombre.matchAll(/\b(\d+(?:[.,]\d+)?)\s?K\b/gi)].map(
    (m) => `${m[1] ?? ""}K`,
  );
  return distancias.length > 0
    ? [...new Set(distancias)].join(" · ")
    : "Por confirmar";
}

// Distancia en kilómetros de una descripción en español o inglés.
export function distanciaDeDescripcion(descripcion: string): string {
  const m = /(\d+(?:[.,]\d+)?)\s*(?:km|kil[oó]metros?|kilometers?)\b/i.exec(
    descripcion,
  );
  return m ? `${(m[1] ?? "").replace(",", ".")}K` : "Por confirmar";
}

// Costo a partir del texto de la página. Paga si aparece un precio mayor que cero;
// gratis solo si la página dice gratis y no muestra precio; en otro caso, por confirmar.
export function costoDeTexto(textoPagina: string): {
  costo_tipo: "gratis" | "paga" | "por_confirmar";
  monto?: string;
} {
  const precios = [
    ...textoPagina.matchAll(/\$\s?(\d{1,3}(?:\.\d{3})+|\d+)/g),
  ].map((m) => Number((m[1] ?? "0").replace(/\./g, "")));
  if (precios.some((precio) => precio > 0)) {
    return { costo_tipo: "paga", monto: "Consultar valores" };
  }
  if (/\bgratis\b/i.test(textoPagina)) return { costo_tipo: "gratis" };
  return { costo_tipo: "por_confirmar" };
}

// Hora de salida, por ejemplo "07:00 hrs" o "Programa: 07:00 hrs.".
export function horaDeTexto(textoPagina: string): string | undefined {
  const m = /(\d{1,2}):(\d{2})\s*hrs/i.exec(textoPagina);
  if (!m) return undefined;
  return `${(m[1] ?? "").padStart(2, "0")}:${m[2] ?? ""}`;
}

// Bloques JSON-LD de una página. Un bloque mal formado se ignora.
export function bloquesJsonLd(html: string): unknown[] {
  const bloques: unknown[] = [];
  for (const m of html.matchAll(
    /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi,
  )) {
    try {
      bloques.push(JSON.parse(m[1] ?? ""));
    } catch {
      // Bloque inválido: se omite.
    }
  }
  return bloques;
}

const TIPOS_EVENTO = ["SportsEvent", "Event"];

// Saca los eventos de un conjunto de bloques JSON-LD, incluidos los que van dentro de listas.
export function eventosDeJsonLd(nodos: unknown[]): Objeto[] {
  const eventos: Objeto[] = [];
  const recorrer = (nodo: unknown): void => {
    if (Array.isArray(nodo)) {
      nodo.forEach(recorrer);
      return;
    }
    if (!esObjeto(nodo)) return;
    const tipo = nodo["@type"];
    if (typeof tipo === "string" && TIPOS_EVENTO.includes(tipo)) {
      eventos.push(nodo);
    }
    recorrer(nodo["@graph"]);
    recorrer(nodo["itemListElement"]);
    recorrer(nodo["item"]);
  };
  nodos.forEach(recorrer);
  return eventos;
}

// Convierte un evento JSON-LD en una carrera. Devuelve null si no es válida, es de otra región o ya pasó.
export function convertirEvento(
  evento: Objeto,
  hoy: string,
  fuente: string,
  urlPagina: string,
  textoPagina: string,
): DatosCarrera | null {
  const nombre = texto(evento["name"]);
  const fecha = texto(evento["startDate"]).slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha) || fecha < hoy) return null;

  const lugar: Objeto = esObjeto(evento["location"]) ? evento["location"] : {};
  const direccion: Objeto = esObjeto(lugar["address"]) ? lugar["address"] : {};
  const localidad = texto(direccion["addressLocality"]) || texto(lugar["name"]);
  const region = texto(direccion["addressRegion"]);
  if (!enLosLagos(localidad, region)) return null;

  const descripcion = texto(evento["description"]);
  const contenido = `${descripcion} ${textoPagina}`;
  const costo = costoDeTexto(contenido);
  const distancia = distanciasDe(nombre);

  const valida = esquemaCarrera.safeParse({
    nombre,
    distancia:
      distancia !== "Por confirmar"
        ? distancia
        : distanciaDeDescripcion(descripcion),
    fecha,
    hora: horaDeTexto(contenido),
    lugar: localidad || region || "Por confirmar",
    costo_tipo: costo.costo_tipo,
    monto: costo.monto,
    link: texto(evento["url"]) || urlPagina,
    fuente,
  });
  return valida.success ? valida.data : null;
}

// Clave para detectar la misma carrera publicada en dos sitios: nombre sin tildes ni signos.
export function claveNombre(nombre: string): string {
  return nombre
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}
