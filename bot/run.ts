import { redactar } from "./redaccion";
import { variablesFaltantes } from "./config";
import {
  cerrarEjecucion,
  guardarPendientes,
  iniciarEjecucion,
} from "./base-datos";
import { FUENTES } from "./fuentes";
import { PAUSA_MS, hoyIso, pausa } from "./comun";

// Ejecuta cada fuente por separado. Si una falla, las demás siguen y su error queda registrado.
async function ejecutarFuente(
  nombre: string,
  descubrir: () => Promise<Parameters<typeof guardarPendientes>[0]>,
  url: string,
): Promise<boolean> {
  const id = await iniciarEjecucion();
  try {
    const carreras = await descubrir();
    const resultado = await guardarPendientes(carreras, url);
    await cerrarEjecucion(id, {
      fuentesOk: 1,
      fuentesFallidas: 0,
      nuevas: resultado.nuevas,
    });
    console.log(
      `[${nombre}] leídas y de la región: ${carreras.length}, nuevas pendientes: ${resultado.nuevas}, ya existentes: ${resultado.existentes}.`,
    );
    return true;
  } catch (error: unknown) {
    await cerrarEjecucion(id, { fuentesOk: 0, fuentesFallidas: 1, nuevas: 0 });
    const secretos = [
      process.env.SUPABASE_SECRET_KEY ?? "",
      process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
    ];
    console.log(`[${nombre}] falló: ${redactar(error, secretos)}`);
    return false;
  }
}

async function ejecutar(): Promise<number> {
  const faltantes = variablesFaltantes(process.env);
  if (faltantes.length > 0) {
    console.log(
      `Faltan variables de entorno: ${faltantes.join(", ")}. Nada se guardó.`,
    );
    return 1;
  }

  const hoy = hoyIso();
  let correctas = 0;
  for (const fuente of FUENTES) {
    const ok = await ejecutarFuente(
      fuente.nombre,
      () => fuente.descubrir(hoy),
      fuente.url,
    );
    if (ok) correctas += 1;
    await pausa(PAUSA_MS);
  }
  // El bot solo falla si ninguna fuente sirvió.
  return correctas > 0 ? 0 : 1;
}

ejecutar()
  .then((codigo) => {
    process.exitCode = codigo;
  })
  .catch((error: unknown) => {
    const secretos = [
      process.env.SUPABASE_SECRET_KEY ?? "",
      process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
    ];
    console.log(
      `La ejecución del bot terminó con un error interno: ${redactar(error, secretos)}`,
    );
    process.exitCode = 1;
  });
