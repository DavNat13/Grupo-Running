import {
  cerrarEjecucion,
  guardarPendientes,
  iniciarEjecucion,
} from "./base-datos";
import { FUENTES } from "./fuentes";
import { idsDeEventos, parsearEvento } from "./extractores/corre-cl";
import { leerPaginaPublica } from "./rastreo";
import type { DatosCarrera } from "../src/schemas/carrera";

// Pausa entre peticiones: un segundo como mínimo, para no sobrecargar a ningún sitio.
const PAUSA_MS = 1_100;

function pausa(ms: number): Promise<void> {
  return new Promise((resolver) => setTimeout(resolver, ms));
}

function hoyIso(): string {
  return new Date().toISOString().slice(0, 10);
}

// Ejecuta el bot una vez: lee la portada de corre.cl, abre cada evento y guarda las carreras de la región como pendientes.
async function ejecutar(): Promise<number> {
  const fuente = FUENTES[0];
  if (!fuente) {
    console.log("No hay fuentes activas.");
    return 1;
  }

  const id = await iniciarEjecucion();
  const portada = await leerPaginaPublica(fuente.url, [
    new URL(fuente.url).hostname,
  ]);
  // Las demás fuentes de docs/12-bot-busqueda.md quedan fuera hasta validarse.
  if (!portada.ok) {
    await cerrarEjecucion(id, { fuentesOk: 0, fuentesFallidas: 1, nuevas: 0 });
    console.log(`[${fuente.nombre}] portada omitida: ${portada.motivo}`);
    return 1;
  }

  const hosts = [new URL(fuente.url).hostname];
  const carreras: DatosCarrera[] = [];
  let eventosLeidos = 0;
  for (const eventoId of idsDeEventos(portada.html)) {
    await pausa(PAUSA_MS);
    const lectura = await leerPaginaPublica(
      `https://corre.cl/evento/${eventoId}`,
      hosts,
    );
    if (!lectura.ok) continue;
    eventosLeidos += 1;
    const carrera = parsearEvento(lectura.html, eventoId, hoyIso());
    if (carrera) carreras.push(carrera);
  }

  const resultado = await guardarPendientes(carreras, fuente.url);
  await cerrarEjecucion(id, {
    fuentesOk: 1,
    fuentesFallidas: 0,
    nuevas: resultado.nuevas,
  });
  console.log(
    `[${fuente.nombre}] eventos leídos: ${eventosLeidos}, de la región y futuros: ${carreras.length}, nuevas pendientes: ${resultado.nuevas}, ya existentes: ${resultado.existentes}.`,
  );
  return 0;
}

ejecutar()
  .then((codigo) => {
    process.exitCode = codigo;
  })
  .catch(() => {
    // Sin detalles de error: podrían contener datos de conexión.
    console.log("La ejecución del bot terminó con un error interno.");
    process.exitCode = 1;
  });
