import { FUENTES, hostsPermitidos } from "./fuentes";
import {
  cerrarEjecucion,
  guardarPendientes,
  iniciarEjecucion,
} from "./base-datos";
import { extraerCarreras } from "./modelo";
import { leerPaginaPublica } from "./rastreo";

// Pausa entre peticiones: un segundo como mínimo, para no sobrecargar a ningún sitio.
const PAUSA_MS = 1_100;

function pausa(ms: number): Promise<void> {
  return new Promise((resolver) => setTimeout(resolver, ms));
}

// Ejecuta el bot una vez: lee cada fuente pública, propone carreras y las guarda como pendientes.
async function ejecutar(): Promise<number> {
  if (!process.env.DEEPSEEK_API_KEY) {
    console.log(
      "El bot no tiene DEEPSEEK_API_KEY: no puede leer las páginas. Nada se guardó.",
    );
    return 1;
  }

  const id = await iniciarEjecucion();
  let fuentesOk = 0;
  let fuentesFallidas = 0;
  let nuevas = 0;

  for (const [indice, fuente] of FUENTES.entries()) {
    if (indice > 0) await pausa(PAUSA_MS);

    const lectura = await leerPaginaPublica(fuente.url, hostsPermitidos());
    if (!lectura.ok) {
      fuentesFallidas += 1;
      console.log(`[${fuente.nombre}] omitida: ${lectura.motivo}`);
      continue;
    }

    const propuesta = await extraerCarreras(lectura.texto, fuente.nombre);
    if (!propuesta.ok) {
      fuentesFallidas += 1;
      console.log(`[${fuente.nombre}] sin propuesta: ${propuesta.motivo}`);
      continue;
    }

    const resultado = await guardarPendientes(propuesta.carreras, fuente.url);
    fuentesOk += 1;
    nuevas += resultado.nuevas;
    console.log(
      `[${fuente.nombre}] propuestas válidas: ${propuesta.carreras.length}, nuevas: ${resultado.nuevas}, ya existentes: ${resultado.existentes}, descartadas por formato: ${propuesta.descartadas}`,
    );
  }

  await cerrarEjecucion(id, { fuentesOk, fuentesFallidas, nuevas });
  console.log(
    `Ejecución terminada. Fuentes correctas: ${fuentesOk}, fallidas: ${fuentesFallidas}, nuevas pendientes: ${nuevas}.`,
  );
  return fuentesOk === 0 ? 1 : 0;
}

ejecutar()
  .then((codigo) => {
    process.exitCode = codigo;
  })
  .catch(() => {
    // Sin detalles de error: podrían contener datos de conexión. El registro queda en la base.
    console.log("La ejecución del bot terminó con un error interno.");
    process.exitCode = 1;
  });
