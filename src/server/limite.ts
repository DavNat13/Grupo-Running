import "server-only";

// Límite de intentos de acceso por IP. Se guarda en memoria del servidor:
// protege de fuerza bruta en una instancia; en despliegues con varias instancias,
// el límite compartido se pasa a la base en una fase posterior (ver docs/10).
const VENTANA_MS = 15 * 60 * 1000;
const MAXIMO_INTENTOS = 5;
const intentos = new Map<string, { cantidad: number; inicio: number }>();

// Devuelve true si el intento está permitido y lo cuenta; false si ya superó el límite.
export function permitirIntento(
  ip: string,
  ahora: number = Date.now(),
): boolean {
  const registro = intentos.get(ip);
  if (!registro || ahora - registro.inicio > VENTANA_MS) {
    intentos.set(ip, { cantidad: 1, inicio: ahora });
    return true;
  }
  if (registro.cantidad >= MAXIMO_INTENTOS) return false;
  registro.cantidad += 1;
  return true;
}
