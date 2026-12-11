import "server-only";
import { createHash } from "node:crypto";

// Huella de una carrera: misma fuente, nombre y fecha dan siempre la misma huella.
// Sirve para no duplicar carreras y para recordar las rechazadas.
export function huellaCarrera(
  fuente: string,
  nombre: string,
  fecha: string,
): string {
  const base = [fuente, nombre, fecha]
    .map((parte) => parte.trim().toLowerCase())
    .join("|");
  return createHash("sha256").update(base, "utf8").digest("hex");
}
