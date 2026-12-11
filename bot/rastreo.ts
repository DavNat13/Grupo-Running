import { AGENTE, rutaPermitida } from "./robots";

// Lectura de páginas públicas: solo HTTPS, solo hosts de la lista, sin cookies ni sesión.
export const TIEMPO_MAXIMO_MS = 15_000;
const MAX_BYTES = 1_500_000;
const MAX_TEXTO = 15_000;
const USER_AGENT = `${AGENTE}/1.0 (revision de calendario de carreras; sin datos personales)`;

export type Lectura =
  { ok: true; html: string; texto: string } | { ok: false; motivo: string };

// Convierte HTML en texto plano legible para el modelo. Quita scripts, estilos y etiquetas.
export function htmlATexto(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_TEXTO);
}

async function conTiempo(
  url: string,
  init: RequestInit = {},
): Promise<Response> {
  return fetch(url, {
    ...init,
    signal: AbortSignal.timeout(TIEMPO_MAXIMO_MS),
    redirect: "follow",
  });
}

// Lee robots.txt. Sin archivo (404) se permite; un error del servidor o de red se trata como prohibido.
async function robotsPermite(origen: string, ruta: string): Promise<boolean> {
  try {
    const respuesta = await conTiempo(`${origen}/robots.txt`, {
      headers: { "User-Agent": USER_AGENT },
    });
    if (respuesta.status === 404) return true;
    if (!respuesta.ok) return false;
    return rutaPermitida(await respuesta.text(), ruta);
  } catch {
    return false;
  }
}

async function leerCuerpo(respuesta: Response): Promise<string | null> {
  const lector = respuesta.body?.getReader();
  if (!lector) return null;

  const trozos: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await lector.read();
    if (done) break;
    total += value.byteLength;
    if (total > MAX_BYTES) {
      await lector.cancel();
      return null;
    }
    trozos.push(value);
  }
  return new TextDecoder("utf-8").decode(Buffer.concat(trozos));
}

export async function leerPaginaPublica(
  url: string,
  hostsPermitidos: string[],
): Promise<Lectura> {
  const destino = new URL(url);
  if (
    destino.protocol !== "https:" ||
    !hostsPermitidos.includes(destino.hostname)
  ) {
    return { ok: false, motivo: "host no permitido" };
  }
  if (
    !(await robotsPermite(destino.origin, destino.pathname + destino.search))
  ) {
    return { ok: false, motivo: "robots.txt no lo permite" };
  }

  let respuesta: Response;
  try {
    respuesta = await conTiempo(destino.toString(), {
      headers: { "User-Agent": USER_AGENT, Accept: "text/html" },
    });
  } catch {
    return { ok: false, motivo: "no respondió" };
  }

  const llegada = new URL(respuesta.url || destino.toString());
  if (!respuesta.ok)
    return { ok: false, motivo: `respuesta ${respuesta.status}` };
  if (
    llegada.protocol !== "https:" ||
    !hostsPermitidos.includes(llegada.hostname)
  ) {
    return { ok: false, motivo: "redirección fuera de la lista" };
  }
  if (!(respuesta.headers.get("content-type") ?? "").includes("text/html")) {
    return { ok: false, motivo: "no es una página HTML" };
  }

  const html = await leerCuerpo(respuesta);
  if (html === null) return { ok: false, motivo: "página demasiado grande" };
  return { ok: true, html, texto: htmlATexto(html) };
}
