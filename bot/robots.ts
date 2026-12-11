// Lectura de robots.txt. Si no hay reglas para el bot, la ruta está permitida.
export const AGENTE = "GrupoRunningBot";

type Regla = { tipo: "allow" | "disallow"; ruta: string };
type Grupo = { agentes: string[]; reglas: Regla[] };

function parsear(robots: string): Grupo[] {
  const grupos: Grupo[] = [];
  let actual: Grupo | null = null;

  for (const lineaCruda of robots.split(/\r?\n/)) {
    const linea = lineaCruda.split("#")[0]?.trim() ?? "";
    const separador = linea.indexOf(":");
    if (separador === -1) continue;

    const campo = linea.slice(0, separador).trim().toLowerCase();
    const valor = linea.slice(separador + 1).trim();

    if (campo === "user-agent") {
      if (actual === null || actual.reglas.length > 0) {
        actual = { agentes: [], reglas: [] };
        grupos.push(actual);
      }
      actual.agentes.push(valor.toLowerCase());
    } else if (
      (campo === "allow" || campo === "disallow") &&
      actual !== null &&
      valor !== ""
    ) {
      actual.reglas.push({ tipo: campo, ruta: valor });
    }
  }
  return grupos;
}

// Devuelve true si el bot puede pedir la ruta según robots.txt.
// Gana la regla de prefijo más larga; ante empate, gana allow.
export function rutaPermitida(robots: string, ruta: string): boolean {
  const grupos = parsear(robots);
  const propio = grupos.find((grupo) =>
    grupo.agentes.includes(AGENTE.toLowerCase()),
  );
  const comodin = grupos.find((grupo) => grupo.agentes.includes("*"));
  const grupo = propio ?? comodin;
  if (!grupo) return true;

  const coincidencias = grupo.reglas.filter((regla) =>
    ruta.startsWith(regla.ruta),
  );
  if (coincidencias.length === 0) return true;

  const maxima = Math.max(...coincidencias.map((regla) => regla.ruta.length));
  const masLargas = coincidencias.filter(
    (regla) => regla.ruta.length === maxima,
  );
  return masLargas.some((regla) => regla.tipo === "allow");
}
